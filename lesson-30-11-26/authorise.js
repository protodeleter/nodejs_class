function authorise(req,res,next,users) {

    // console.log(req.route.path)

    const {username, password, role} = req.body;
    const cur_user = users.filter( (cur)  => {
        return cur.username === username && cur.password === password && cur.role === role;
    })
    next()


    return cur_user;
}

module.exports = authorise;