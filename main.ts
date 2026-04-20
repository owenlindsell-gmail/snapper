namespace SpriteKind {
    export const PowerPill = SpriteKind.create()
}
function set_move_direction () {
    if (controller.up.isPressed()) {
        move_direction = up
    } else if (controller.down.isPressed()) {
        move_direction = down
    } else if (controller.right.isPressed()) {
        move_direction = right
    } else if (controller.left.isPressed()) {
    	
    }
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    move_direction = up
})
function initialise_directions () {
    right = 1
    left = 2
    down = 3
    up = 4
}
function intialise_ghosts () {
    red_ghost = sprites.create(assets.image`snapper-left7`, SpriteKind.Enemy)
    red_ghost.setPosition(164, 100)
}
function initialise_walls () {
    scene.setTile(3, img`
        d d d d d d d d 
        d d d d d d d d 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        d d d d d d d d 
        d d d d d d d d 
        `, true)
    scene.setTile(9, img`
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        `, true)
    scene.setTile(14, img`
        . . d d d d d d 
        d d d d d d d d 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d d d d d d d 
        . . d d d d d d 
        `, true)
    scene.setTile(4, img`
        d d d d d d . . 
        d d d d d d d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        d d d d d d d d 
        d d d d d d . . 
        `, true)
    scene.setTile(7, img`
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d d d d d d d 
        . . d d d d . . 
        `, true)
    scene.setTile(8, img`
        . . d d d d . . 
        d d d d d d d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        d d . . . . d d 
        `, true)
    scene.setTile(1, img`
        . . d d d d d d 
        d d d d d d d d 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . d d 
        `, true)
    scene.setTile(2, img`
        d d d d d d . . 
        d d d d d d d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        d d . . . . d d 
        `, true)
    scene.setTile(5, img`
        d d . . . . d d 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d d d d d d d 
        . . d d d d d d 
        `, true)
    scene.setTile(6, img`
        d d . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        d d d d d d d d 
        d d d d d d . . 
        `, true)
    scene.setTile(10, img`
        d d d d d d d d 
        d d d d d d d d 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        d d . . . . d d 
        `, true)
    scene.setTile(11, img`
        d d . . . . d d 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        d d d d d d d d 
        d d d d d d d d 
        `, true)
    scene.setTile(12, img`
        d d . . . . d d 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . . . 
        d d . . . . d d 
        `, true)
    scene.setTile(13, img`
        d d . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        . . . . . . d d 
        d d . . . . d d 
        `, true)
    scene.setTile(15, img`
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        e e e e e e e e 
        `, true)
    scene.setTile(0, img`
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        `, false)
}
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.right.isPressed()) {
        move_direction = right
    } else if (controller.up.isPressed()) {
        move_direction = up
    } else if (controller.left.isPressed()) {
        move_direction = left
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    move_direction = left
})
info.onScore(15000, function () {
    info.changeLifeBy(1)
    music.play(music.createSong(hex`00c8000408010200001c00010a006400f401640000040000000000000000000000000005000004120000000400012708000c00012710001400012706001c00010a006400f401640000040000000000000000000000000000000002120000000400012a08000c00012a10001400012a`), music.PlaybackMode.InBackground)
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.left.isPressed()) {
        move_direction = left
    } else if (controller.up.isPressed()) {
        move_direction = up
    } else if (controller.down.isPressed()) {
        move_direction = down
    }
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.right.isPressed()) {
        move_direction = right
    } else if (controller.up.isPressed()) {
        move_direction = up
    } else if (controller.down.isPressed()) {
        move_direction = down
    }
})
function initialise_pills () {
    for (let pill_matrix_y = 0; pill_matrix_y <= 19; pill_matrix_y++) {
        for (let pill_matrix_x = 0; pill_matrix_x <= 25; pill_matrix_x++) {
            pill_x = pill_matrix_x * 12 + 17
            pill_y = pill_matrix_y * 12 + 15
            if (pill_matrix_x > 9 && pill_matrix_x < 13) {
                pill_x = pill_x + (pill_matrix_x - 9)
            } else if (pill_matrix_x > 12 && pill_matrix_x < 17) {
                pill_x = pill_x + (pill_matrix_x - 10)
            } else if (pill_matrix_x > 16) {
                pill_x = pill_x + 6
            }
            if (pill_matrix_y > 11 && pill_matrix_y < 15) {
                pill_y = pill_y - (pill_matrix_y - 11)
            } else if (pill_matrix_y > 14) {
                pill_y = pill_y - 3
            }
            current_col = Math.ceil(pill_x / 8) - 1
            current_row = Math.ceil(pill_y / 8) - 1
            if (tiles.tileImageAtLocation(tiles.getTileLocation(current_col, current_row)).equals(img`
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                . . . . . . . . 
                `)) {
                pill = sprites.create(img`
                    b b 
                    b b 
                    `, SpriteKind.Food)
                pill.setPosition(pill_x, pill_y)
            }
        }
    }
    scene.setTile(15, img`
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        . . . . . . . . 
        `, false)
}
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    move_direction = right
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    if (controller.right.isPressed()) {
        move_direction = right
    } else if (controller.left.isPressed()) {
        move_direction = left
    } else if (controller.down.isPressed()) {
        move_direction = down
    }
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    move_direction = down
})
function animate_ghosts () {
	
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.PowerPill, function (sprite, otherSprite) {
    music.play(music.createSoundEffect(WaveShape.Sawtooth, 290, 1, 255, 255, 50, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite)
})
function animate_snapper () {
    if (move_direction == right) {
        old_cordinate = snapper.x
        snapper.x += 4
        if (snapper.x != old_cordinate) {
            if (right_snapper == 0) {
                snapper.setImage(assets.image`snapper-up`)
                right_snapper = 1
            } else {
                snapper.setImage(assets.image`snapper-right`)
                right_snapper = 0
            }
        }
    } else if (move_direction == left) {
        old_cordinate = snapper.x
        snapper.x += -4
        if (snapper.x != old_cordinate) {
            if (left_snapper == 0) {
                snapper.setImage(assets.image`snapper-down`)
                left_snapper = 1
            } else {
                snapper.setImage(assets.image`snapper-left`)
                left_snapper = 0
            }
        }
    } else if (move_direction == down) {
        old_cordinate = snapper.y
        snapper.y += 4
        if (snapper.y != old_cordinate) {
            if (down_snapper == 0) {
                snapper.setImage(assets.image`snapper-down0`)
                down_snapper = 1
            } else {
                snapper.setImage(assets.image`snapper-left8`)
                down_snapper = 0
            }
        }
    } else if (move_direction == up) {
        old_cordinate = snapper.y
        snapper.y += -4
        if (snapper.y != old_cordinate) {
            if (up_snapper == 0) {
                snapper.setImage(assets.image`snapper-down1`)
                up_snapper = 1
            } else {
                snapper.setImage(assets.image`snapper-left9`)
                up_snapper = 0
            }
        }
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 403, 255, 0, 80, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    info.changeScoreBy(10)
    sprites.destroy(otherSprite)
})
function initialise_snapper () {
    snapper = sprites.create(assets.image`snapper-left`, SpriteKind.Player)
    snapper.setPosition(160, 192)
    move_direction = 2
}
let old_cordinate = 0
let pill: Sprite = null
let current_row = 0
let current_col = 0
let pill_y = 0
let pill_x = 0
let red_ghost: Sprite = null
let left = 0
let right = 0
let down = 0
let up = 0
let move_direction = 0
let up_snapper = 0
let down_snapper = 0
let left_snapper = 0
let right_snapper = 0
let snapper: Sprite = null
scene.setTileMap(img`
    13333333333333333333a33333333333333333332
    9...................9...................9
    9...................9...................9
    9..1332..133a33334..7..e3333a332..1332..9
    9ff9ff9..9ff9...............9ff9..9ff9ff9
    9ff9ff9..9ff9...............9ff9..9ff9ff9
    9..5336..5336..e3333a33334..5336..5336..9
    9...................9...................9
    9...................9...................9
    9..e334..e33a33334ff7ffe3333a334..e334..9
    9...........9fffffffffffffff9...........9
    9...........9fffffffffffffff9...........9
    5333333332..9ff1334fffe332ff9..1333333336
    fffffffff9..9ff9fffffffff9ff9..9fffffffff
    3333333336..7ff9fffffffff9ff7..5333333333
    ffffffffff..fff9fffffffff9fff..ffffffffff
    ffffffffff..fff9fffffffff9fff..ffffffffff
    3333333332..8ff9fffffffff9ff8..1333333333
    fffffffff9..9ff9fffffffff9ff9..9fffffffff
    1333333336..7ff53333a33336ff7..5333333332
    9...................9...................9
    9...................9...................9
    9..e332..e33333334..7..e33333334..1334..9
    9ff...9............ff.............9...ff9
    9ff...9............ff.............9...ff9
    c334..5334..8..e3333a33334..8..e336..e33d
    9...........9.......9.......9...........9
    9...........9.......9.......9...........9
    9..e33333333b33334..7..e3333b333333334..9
    9.......................................9
    9.......................................9
    53333333333333333333333333333333333333336
    `, TileScale.Eight)
initialise_snapper()
scene.cameraFollowSprite(snapper)
initialise_walls()
intialise_ghosts()
initialise_directions()
initialise_pills()
info.setLife(2)
let game_speed = 90
right_snapper = 0
left_snapper = 0
down_snapper = 0
up_snapper = 0
move_direction = 0
game.onUpdate(function () {
    if (move_direction == left) {
        snapper.vx = -100
    } else if (move_direction == right) {
        snapper.vx = 100
    } else if (move_direction == up) {
        snapper.vy = -100
    } else if (move_direction == down) {
        snapper.vy = 100
    }
})
