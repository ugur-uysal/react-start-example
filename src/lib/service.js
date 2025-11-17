import axios from "axios";

const getData = async (user_id) => {
  try {
    //user_id parametresine göre user bilgisi çekilir.
    const { data: user } = await axios(
      "https://jsonplaceholder.typicode.com/users/" + user_id
    );

    //user_id parametresine göre post bilgisi çekilir.
    const { data: post } = await axios(
      "https://jsonplaceholder.typicode.com/posts?userId=" + user_id
    );

    return { ...user, posts: post };
  } catch (error) {
    console.log("Veri alınırken hata oluştu:", error);
  }
};

export default getData;
