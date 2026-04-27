module.exports = (name, id) => {
    let emote;
    if (id === null) {
        emote = name;
    } else {
        emote = name+":"+id;
    }
    return emote;
}
