input.onButtonPressed(Button.A, function () {
    tiempo = 0
    while (tiempo < 5000) {
        if (PlanetX_AILens.colorCheck(PlanetX_AILens.ColorLs.blue)) {
            wuKong.stopAllMotor()
            basic.pause(2000)
            basic.showIcon(IconNames.Heart)
            wuKong.setAllMotor(20, 20)
            basic.pause(600)
            basic.clearScreen()
            wuKong.setAllMotor(20, 0)
            basic.pause(500)
            tiempo = 5000
        } else {
            if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_3)) {
                wuKong.setAllMotor(20, 20)
            }
            if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_1)) {
                wuKong.setAllMotor(0, 30)
            }
            if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_2)) {
                wuKong.setAllMotor(30, 0)
            }
            tiempo += 100
            basic.pause(100)
        }
    }
    wuKong.stopAllMotor()
    basic.pause(5000)
    tiempo = 0
    while (tiempo < 5000) {
        PlanetX_AILens.cameraImage()
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_3)) {
            wuKong.setAllMotor(20, 20)
        }
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_1)) {
            wuKong.setAllMotor(0, 30)
        }
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_2)) {
            wuKong.setAllMotor(30, 0)
        }
        if (PlanetX_AILens.colorCheck(PlanetX_AILens.ColorLs.red)) {
            wuKong.stopAllMotor()
            basic.pause(2000)
            wuKong.setAllMotor(20, 20)
            basic.pause(700)
            tiempo = 5000
            wuKong.stopAllMotor()
            basic.pause(2000)
        }
        tiempo += 100
        basic.pause(100)
    }
    tiempo = 0
    while (tiempo < 5000) {
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_3)) {
            wuKong.setAllMotor(20, 20)
        }
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_1)) {
            wuKong.setAllMotor(0, 20)
        }
        if (Environment.doubleTrackingValue(DigitalPin.P1, DigitalPin.P2, Environment.TrackingStateType.Tracking_State_2)) {
            wuKong.setAllMotor(20, 0)
        }
        tiempo += 100
        basic.pause(100)
    }
    wuKong.stopAllMotor()
})
let tiempo = 0
tiempo = 0
PlanetX_AILens.initModule()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.Color)
basic.forever(function () {
    PlanetX_AILens.cameraImage()
})
