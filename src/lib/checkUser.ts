import { currentUser } from "@clerk/nextjs/server";
import { db } from "./db";
export const checkUser = async()=>{
    const user = await currentUser();
    if(!user){
        return null;
    }
    const loggedinuser = await db.user.findUnique({
        where:{
            clerkUserid :user.id,
        },
    });

    if(loggedinuser){
        return loggedinuser;
    }

   const newUser = await db.user.create({
    data: {
      clerkUserid: user.id,
      name: `${user.firstName} ${user.lastName}`,
      imageUrl: user.imageUrl,
      email: user.emailAddresses[0]?.emailAddress,
    },
  });

  return newUser;
};




