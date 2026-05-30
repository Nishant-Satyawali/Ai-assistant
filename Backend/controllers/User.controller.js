import User from "../models/User.model.js"
import geminiResponse from "../gemini.js"
import moment from "moment"
import { response } from "express"
export const getCurrentUser = async(req, res)=>{
    try {
        const userId = req.userId
        const user = await User.findById(userId).select("-password")
        if(!user) return res.status(400).json({message:"User not found"})
            return res.status(200).json(user)
    } catch (error) {
        return res.status(400).json({message:"get current user "})
    }
}

 export const updateAssistance = async(req,res)=>{
   try {
     const {assistantName,imageURL} = req.body
     let assistantImg;

    //  if(req.file){
    //      assistantImg = await uploadOnCloudianry(req.file.path)
    //  }else{
    //      assistantImg = imageURL
    //  }

    if (req.file && req.file.path) {
      assistantImg = await uploadOnCloudianry(req.file.path);
    } else if (imageURL) {
      assistantImg = imageURL;
    } else {
      return res.status(400).json({ message: "No image provided" });
    }
 
     const user = await User.findByIdAndUpdate(req.userId,{
         assistantImg , assistantName
     },{new:true}).select("-password")
     return res.status(200).json(user)

   }catch (error) {

    return res.status(200).json({message:" error in Upadting assistance details "})
   }
  } 

// export const askToAssistance = async (req,res)=>{
//   try {
//     const {command} = req.body
//     const user  = await User.findById(req.userId)
//     if(!user) return res.status(404).json({response:"User Not Found"});
//     user.history.push(command);
//     await user.save();
//     const name = user.name
//     const assistantName = user.assistantName
  
//     const result =  await geminiResponse(command,assistantName,name)
//     if (!result || typeof result!=="string") return res.status(500).json({ response: "Gemini API returned no result" });

//     const jsonMatch = result.match(/{[\s\S]*}/)
  
//     if(!jsonMatch) return res.status(400).json({message:"sorry i didn't get it "})
//     const gemResult = JSON.parse(jsonMatch[0])
//     const type = gemResult.type
//     switch(type){
//       case 'get_date': 
//         return res.json({
//           type,
//           userinput:gemResult.userinput,
//           response:`current date is ${moment().format("YYYY-MM-DD")}`
//       })
//       case 'get_time':
//         return res.json({
//          type,
//          userinput:gemResult.userinput,
//          response:`current time is ${moment().format("hh:mm A")}`
//       })
//       case 'get_day':
//         return res.json({
//          type,
//          userinput:gemResult.userinput,
//          response:`today is ${moment().format("dddd")}`
//       })
//       case 'get_month':
//         return res.json({
//          type,
//          userinput:gemResult.userinput,
//          response:`today is ${moment().format("MMMM")}`
//       })
//       case "general":
//       case "google_search":
//       case "youtube_search":
//       case "youtube_play":
//       case "calculator_open":
//       case "instagram_open":
//       case "facebook_open":
//       case "weather_show":
//         return res.json({
//           type,
//           userinput:gemResult.userinput,
//           response:gemResult.response
//         })
//       default:
//         return res.status(400).json({
//           response:"I didn't understand that command "
//         })
  
//     }
  
//   } catch (error) {
//     console.log("error in askToAssistant ")
//     return res.status(500).json({
//           response:"Ask gemini error \n" + error
//         })
//   }
// }

export const askToAssistance = async (req, res) => {
  try {
    const { command } = req.body;
    if (!command) {
      return res.json({ response: "No command provided" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.json({ response: "User not found" });
    }

    user.history = user.history || [];
    user.history.push(command);
    await user.save();

    const result = await geminiResponse(
      command,
      user.assistantName || "Assistant",
      user.name || "User"
    );

    if (!result || typeof result !== "string") {
      return res.json({ response: "Gemini failed to respond" });
    }

    const match = result.match(/{[\s\S]*}/);
    if (!match) {
      return res.json({ response: result }); // 🔥 fallback
    }

    let gem;
    try {
      gem = JSON.parse(match[0]);
    } catch {
      return res.json({ response: result });
    }

    const { type = "general", userinput = command, response } = gem;

    return res.json({
      type,
      userinput,
      response: response || "Okay"
    });

  } catch (err) {
    console.error("askToAssistance error:", err);
    return res.json({
      response: "Something went wrong, please try again"
    });
  }
};
