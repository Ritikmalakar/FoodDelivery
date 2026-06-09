import jwt from "jsonwebtoken";

export async function authUser(req, res, next) {

  try {

    const token =
      req.cookies.token ||
      req.headers.authorization?.replace(
        "Bearer ",
        ""
      );

    if (!token) {
      return res.status(401).send({
        success: false,
        message: "No token"
      });
    }

    const decode = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decode;

    next();

  } catch (err) {

    console.log(err);

    return res.status(401).send({
      success: false,
      message: "Invalid token"
    });
  }
}

