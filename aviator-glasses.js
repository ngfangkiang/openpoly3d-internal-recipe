// Asset: aviator_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Iconic stylized vinyl-chibi aviator sunglasses with teardrop lenses, double brow bar,
// optional vintage pilot leather side shields, and zeroed foldable temple hinges.

export const meta = {
    id: 'aviator_glasses',
    name: 'Aviator Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_face', 'foldable_temples'],
    sceneTags: ['eyewear', 'aviator', 'sunglasses', 'wearable', 'face_wear', 'pilot'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'gold_classic',
            options: ['gold_classic', 'chrome_mirror', 'gunmetal_tactical', 'rose_copper']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.95,
            max: 1.15,
            step: 0.05
        },
        lensWidthRatio: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.88,
            max: 1.16,
            step: 0.04
        },
        trimKit: {
            type: 'select',
            group: 'structure',
            default: 'classic_double_bar',
            options: ['classic_double_bar', 'pilot_shields', 'minimal_wire']
        },
        foldAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Classic Gold Aviator',
            values: {
                colorway: 'gold_classic',
                fitClearance: 1.0,
                lensWidthRatio: 1.0,
                trimKit: 'classic_double_bar',
                foldAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Folded Wire Compact',
            values: {
                colorway: 'chrome_mirror',
                fitClearance: 0.95,
                lensWidthRatio: 0.88,
                trimKit: 'minimal_wire',
                foldAmount: 0.8,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Expedition Pilot Shields',
            values: {
                colorway: 'rose_copper',
                fitClearance: 1.15,
                lensWidthRatio: 1.16,
                trimKit: 'pilot_shields',
                foldAmount: 0.0,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night HUD Tactical',
            values: {
                colorway: 'gunmetal_tactical',
                fitClearance: 1.05,
                lensWidthRatio: 1.04,
                trimKit: 'classic_double_bar',
                foldAmount: 0.2,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Desert Leather Shield',
            values: {
                colorway: 'gold_classic',
                fitClearance: 1.05,
                lensWidthRatio: 1.08,
                trimKit: 'pilot_shields',
                foldAmount: 0.4,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['pilot_leather_helmet', 'retro_flight_jacket_cape', 'tactical_nvg_goggles', 'vintage_aviator_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_classic', 'chrome_mirror', 'gunmetal_tactical', 'rose_copper'], 'gold_classic');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const lensWidthRatio = clamp(options.lensWidthRatio, 0.88, 1.16, 1.0);
    const trimKit = pick(options.trimKit, ['classic_double_bar', 'pilot_shields', 'minimal_wire'], 'classic_double_bar');
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensWidthRatio, trimKit, foldAmount, nightMode, scale: S });

    const PALETTES = {
        gold_classic: {
            frame: '#D4A24C',
            hardware: '#E5BE6F',
            lens: '#2B5B4A',
            earTip: '#4B2E1E',
            leather: '#6E4726',
            nosePad: '#F2E7D5',
            hud: '#FF9E2C'
        },
        chrome_mirror: {
            frame: '#C2CDD8',
            hardware: '#E2E9F0',
            lens: '#3D78A8',
            earTip: '#2E333B',
            leather: '#48505C',
            nosePad: '#EEF5FB',
            hud: '#00E5FF'
        },
        gunmetal_tactical: {
            frame: '#3A414A',
            hardware: '#6B7480',
            lens: '#23303B',
            earTip: '#1F242B',
            leather: '#3E332B',
            nosePad: '#C8CFD8',
            hud: '#00E5FF'
        },
        rose_copper: {
            frame: '#C77D63',
            hardware: '#E2A48B',
            lens: '#7B4634',
            earTip: '#5A3224',
            leather: '#7E4D32',
            nosePad: '#F8E9DC',
            hud: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_classic;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseTempleHalfW = (clr.templeHalfW || 0.165) * S;
    const baseTempleLen = (clr.templeLen || 0.245) * S;
    const baseBridgeZ = (clr.bridgeZ || 0.0) * S;
    const bridgeHalfW = 0.022 * S;
    const maxLensW = Math.max(0.08 * S, baseTempleHalfW - bridgeHalfW - 0.012 * S);
    const lensW = Math.min(maxLensW, (0.118 * S) * lensWidthRatio);
    const lensHalfW = lensW * 0.5;
    const lensH = lensW * 0.84;
    const lensCenterX = bridgeHalfW + lensHalfW;
    const lensCenterY = -0.010 * S;
    const lensZ = baseBridgeZ + 0.014 * S;
    const frameWrap = 0.018 * S;
    const hingeY = lensCenterY + lensH * 0.24;
    const hingeZ = lensZ - frameWrap - 0.016 * S;
    const hasBrowBar = trimKit !== 'minimal_wire';
    const hasSideShields = trimKit === 'pilot_shields';

    const L = strictLayout({
        S,
        templeHalfW: baseTempleHalfW,
        templeLen: baseTempleLen,
        bridgeZ: baseBridgeZ,
        bridgeHalfW,
        lensW,
        lensHalfW,
        lensH,
        lensCenterX,
        lensCenterY,
        lensZ,
        frameWrap,
        hingeY,
        hingeZ,
        browY: lensCenterY + lensH * 0.45,
        rRim: 0.0082 * S,
        rBridge: 0.0064 * S,
        rBrow: 0.0068 * S,
        rHinge: 0.0072 * S,
        rPin: 0.0036 * S,
        rNoseWire: 0.0034 * S,
        rEmitter: 0.0042 * S,
        hasBrowBar,
        hasSideShields
    });

    const matFrame = makeMat('mat_aviator_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matHardware = makeMat('mat_aviator_hardware', 'secondary_trim', {
        color: pal.hardware,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matEarTip = makeMat('mat_aviator_eartip', 'primary_surface', {
        color: pal.earTip,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matLeather = makeMat('mat_aviator_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matNosePad = makeMat('mat_aviator_nosepad', 'secondary_trim', {
        color: pal.nosePad,
        roughness: 0.58,
        metalness: 0.02
    });
    const matLens = makeMat('mat_aviator_lens', 'glass_clear', {
        color: pal.lens,
        roughness: 0.10,
        metalness: 0.38,
        hdrMetalness: 0.58,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matHudLed = makeMat('mat_aviator_hud_led', 'emissive_core', {
        color: pal.hud,
        roughness: 0.16,
        metalness: 0.10,
        emissive: pal.hud,
        emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.hud,
        dayEmissiveIntensity: 0.15,
        nightEmissive: pal.hud,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_aviator_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx2d.strokeStyle = '#E8C46A';
        ctx2d.lineWidth = Math.max(4, w * 0.03);
        ctx2d.strokeRect(w * 0.10, h * 0.16, w * 0.80, h * 0.68);
        ctx2d.fillStyle = '#F7DF9B';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.44);
        ctx2d.lineTo(w * 0.42, h * 0.44);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.58, h * 0.44);
        ctx2d.lineTo(w * 0.82, h * 0.44);
        ctx2d.lineTo(w * 0.68, h * 0.58);
        ctx2d.lineTo(w * 0.50, h * 0.68);
        ctx2d.lineTo(w * 0.32, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#252B33';
        ctx2d.font = `700 ${Math.round(h * 0.22)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AV-01', w * 0.5, h * 0.52, w * 0.34);
    }, {
        width: 256,
        height: 128,
        roughness: 0.36,
        metalness: 0.22,
        transparent: true,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.hud,
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_classic;
        if (matByName.mat_aviator_frame) matByName.mat_aviator_frame.color.set(p.frame);
        if (matByName.mat_aviator_hardware) matByName.mat_aviator_hardware.color.set(p.hardware);
        if (matByName.mat_aviator_eartip) matByName.mat_aviator_eartip.color.set(p.earTip);
        if (matByName.mat_aviator_leather) matByName.mat_aviator_leather.color.set(p.leather);
        if (matByName.mat_aviator_nosepad) matByName.mat_aviator_nosepad.color.set(p.nosePad);
        if (matByName.mat_aviator_lens) matByName.mat_aviator_lens.color.set(p.lens);
        if (matByName.mat_aviator_hud_led) {
            matByName.mat_aviator_hud_led.color.set(p.hud);
            setDayEmissive(matByName.mat_aviator_hud_led, p.hud, 0.15);
            setNightEmissive(matByName.mat_aviator_hud_led, p.hud, 1.45);
        }
        if (matByName.mat_aviator_crest) {
            setNightEmissive(matByName.mat_aviator_crest, p.hud, 0.45);
        }
    });

    const evalWrapZ = (absX) => {
        const u = Math.min(1.15, absX / Math.max(0.05, L.templeHalfW));
        return L.lensZ - L.frameWrap * (u * u);
    };

    const evalTeardrop2D = (theta) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        let u = c;
        let v = s;
        if (v > 0) {
            v = v * 0.86;
            if (u > 0) u = u + 0.05 * v;
        } else {
            const drop = -v;
            if (u >= 0) {
                v = v * 1.12;
                u = u + 0.07 * drop;
            } else {
                v = v * 1.04;
                u = u + 0.22 * drop * (-u);
            }
        }
        return [u * L.lensHalfW, v * (L.lensH * 0.5)];
    };

    const frameGroup = markNamedPart(makeGroup('front_frame_group'));
    animGroup.add(frameGroup);

    const innerRimX = L.lensCenterX - L.lensHalfW;
    const outerRimX = L.lensCenterX + L.lensHalfW;
    const wrapInner = L.lensZ - evalWrapZ(innerRimX);
    const wrapOuter = L.lensZ - evalWrapZ(outerRimX);
    const lensYawAbs = Math.atan2(wrapOuter - wrapInner, L.lensW);
    const lensMidZ = L.lensZ - (wrapInner + wrapOuter) * 0.5;

    const rimSamples = lodSeg(24, 16);
    const baseTeardropPts = [];
    for (let i = 0; i < rimSamples; i++) {
        const theta = (i / rimSamples) * Math.PI * 2;
        baseTeardropPts.push(evalTeardrop2D(theta));
    }

    const hingeKnuckleGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rHinge, -0.011 * S],
        [L.rHinge * 1.08, -0.005 * S],
        [L.rHinge * 0.88, -0.004 * S],
        [L.rHinge * 0.88, 0.004 * S],
        [L.rHinge * 1.08, 0.005 * S],
        [L.rHinge, 0.011 * S],
        [0, 0.011 * S]
    ], lodSeg(12, 8));

    const hingePinGeo = makeLatheProfile([
        [0, -0.0135 * S],
        [L.rPin, -0.0135 * S],
        [L.rPin, 0.0135 * S],
        [L.rPin * 1.35, 0.0145 * S],
        [0, 0.0155 * S]
    ], lodSeg(10, 6));

    const ferruleGeo = makeLatheProfile([
        [0, -0.0055 * S],
        [0.0105 * S, -0.0055 * S],
        [0.0118 * S, 0],
        [0.0105 * S, 0.0055 * S],
        [0, 0.0055 * S]
    ], lodSeg(12, 8));

    const browFerruleGeo = makeLatheProfile([
        [0, -0.005 * S],
        [0.010 * S, -0.005 * S],
        [0.011 * S, 0],
        [0.010 * S, 0.005 * S],
        [0, 0.005 * S]
    ], lodSeg(12, 8));

    const ventRingGeo = makeLatheProfile([
        [0, -0.003 * S],
        [0.0052 * S, -0.003 * S],
        [0.0058 * S, 0.002 * S],
        [0, 0.0025 * S]
    ], lodSeg(10, 6));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const rimPts3D = baseTeardropPts.map(([u, v]) => {
            const wx = sgn * (L.lensCenterX + u);
            const wy = L.lensCenterY + v;
            const wz = evalWrapZ(Math.abs(wx));
            return [wx, wy, wz];
        });
        const rimGeo = makeTaperedTube(rimPts3D, L.rRim, {
            closed: true,
            tubularSeg: lodSeg(28, 18),
            radialSeg: lodSeg(10, 6)
        });
        frameGroup.add(markNamedPart(makeMesh(`lens_rim_${side}`, rimGeo, matFrame)));

        const lens2D = baseTeardropPts.map(([u, v]) => [sgn * u * 0.96, v * 0.96]);
        if (sgn < 0) lens2D.reverse();
        const lensGeo = makeBeveledExtrude(lens2D, 0.0046 * S, 0.0012 * S, {
            bevelSegments: 2,
            smoothBevel: true
        });
        const lensMesh = markNamedPart(makeMesh(`lens_glass_${side}`, lensGeo, matLens, false));
        lensMesh.position.set(sgn * L.lensCenterX, L.lensCenterY, lensMidZ);
        lensMesh.rotation.y = sgn * lensYawAbs;
        frameGroup.add(lensMesh);

        const noseArmPts = [
            [sgn * (L.bridgeHalfW + 0.004 * S), L.lensCenterY + 0.008 * S, evalWrapZ(L.bridgeHalfW) - 0.002 * S],
            [sgn * (L.bridgeHalfW - 0.004 * S), L.lensCenterY - 0.002 * S, evalWrapZ(L.bridgeHalfW) - 0.015 * S],
            [sgn * (L.bridgeHalfW - 0.006 * S), L.lensCenterY - 0.012 * S, evalWrapZ(L.bridgeHalfW) - 0.022 * S]
        ];
        frameGroup.add(makeMesh(`nose_pad_arm_${side}`, makeTaperedTube(noseArmPts, L.rNoseWire, 8, 6), matHardware));

        const padMesh = makeMesh(
            `nose_pad_${side}`,
            makeRoundedBox(0.011 * S, 0.022 * S, 0.008 * S, 0.0038 * S, 2, 2.5),
            matNosePad
        );
        padMesh.position.set(sgn * (L.bridgeHalfW - 0.006 * S), L.lensCenterY - 0.013 * S, evalWrapZ(L.bridgeHalfW) - 0.024 * S);
        padMesh.rotation.set(0.18, sgn * 0.42, sgn * -0.15);
        frameGroup.add(padMesh);

        const outerAnchorX = sgn * outerRimX;
        const outerAnchorZ = evalWrapZ(outerRimX);
        const endpieceW = Math.max(0.022 * S, (L.templeHalfW - outerRimX) + 0.018 * S);
        const endpieceCenterX = sgn * ((outerRimX + L.templeHalfW) * 0.5 + 0.001 * S);
        const endpieceMesh = markNamedPart(makeMesh(
            `endpiece_${side}`,
            makeRoundedBox(endpieceW, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.4),
            matFrame
        ));
        endpieceMesh.position.set(endpieceCenterX, L.hingeY, outerAnchorZ - 0.006 * S);
        frameGroup.add(endpieceMesh);

        const rivetPlaque = makeMesh(
            `endpiece_rivet_${side}`,
            makeRoundedBox(0.014 * S, 0.0075 * S, 0.006 * S, 0.002 * S, 2, 2.3),
            matHardware
        );
        rivetPlaque.position.set(endpieceCenterX, L.hingeY, outerAnchorZ + 0.005 * S);
        frameGroup.add(rivetPlaque);

        const hudEmitter = makeMesh(
            `hud_emitter_${side}`,
            makeRoundedBox(0.010 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.4),
            matHudLed,
            false
        );
        hudEmitter.position.set(sgn * (L.lensCenterX + L.lensHalfW * 0.45), L.browY - 0.005 * S, evalWrapZ(L.lensCenterX + L.lensHalfW * 0.45) - 0.007 * S);
        frameGroup.add(hudEmitter);

        const knuckle = makeMesh(`hinge_knuckle_${side}`, hingeKnuckleGeo, matHardware);
        knuckle.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        frameGroup.add(knuckle);

        const pin = makeMesh(`hinge_pin_${side}`, hingePinGeo, matFrame);
        pin.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        frameGroup.add(pin);

        if (L.hasSideShields) {
            const shieldGeo = makeCurvedPatch(0.036 * S, L.lensH * 0.62, 0.006 * S, 0.008 * S, 0.004 * S, {
                segX: 8,
                segY: 8,
                oval: 0.35
            });
            const shieldMesh = markNamedPart(makeMesh(`side_shield_${side}`, shieldGeo, matLeather));
            shieldMesh.position.set(sgn * (L.templeHalfW + 0.006 * S), L.lensCenterY + 0.004 * S, outerAnchorZ - 0.022 * S);
            shieldMesh.rotation.y = sgn * (Math.PI * 0.5);
            frameGroup.add(shieldMesh);

            for (const [idx, vy] of [-0.014 * S, 0.014 * S].entries()) {
                const vent = makeMesh(`shield_vent_${side}_${idx + 1}`, ventRingGeo, matHardware);
                vent.position.set(sgn * (L.templeHalfW + 0.009 * S), L.lensCenterY + 0.004 * S + vy, outerAnchorZ - 0.022 * S);
                vent.rotation.z = -sgn * (Math.PI * 0.5);
                frameGroup.add(vent);
            }
        }
    }

    const bridgeArchPts = [
        [-(L.bridgeHalfW + 0.005 * S), L.lensCenterY + 0.016 * S, evalWrapZ(L.bridgeHalfW)],
        [-L.bridgeHalfW * 0.48, L.lensCenterY + 0.025 * S, L.lensZ + 0.004 * S],
        [0, L.lensCenterY + 0.027 * S, L.lensZ + 0.006 * S],
        [L.bridgeHalfW * 0.48, L.lensCenterY + 0.025 * S, L.lensZ + 0.004 * S],
        [L.bridgeHalfW + 0.005 * S, L.lensCenterY + 0.016 * S, evalWrapZ(L.bridgeHalfW)]
    ];
    frameGroup.add(markNamedPart(makeMesh(
        'nose_bridge_arch',
        makeTaperedTube(bridgeArchPts, L.rBridge, 14, 8),
        matFrame
    )));

    let medallionY = L.lensCenterY + 0.027 * S;
    let medallionZ = L.lensZ + 0.006 * S;

    if (L.hasBrowBar) {
        const browSpanX = L.lensCenterX + L.lensHalfW * 0.25;
        const browPts = [
            [-browSpanX, L.browY - 0.004 * S, evalWrapZ(browSpanX)],
            [-L.bridgeHalfW * 1.4, L.browY + 0.004 * S, L.lensZ + 0.002 * S],
            [0, L.browY + 0.006 * S, L.lensZ + 0.004 * S],
            [L.bridgeHalfW * 1.4, L.browY + 0.004 * S, L.lensZ + 0.002 * S],
            [browSpanX, L.browY - 0.004 * S, evalWrapZ(browSpanX)]
        ];
        frameGroup.add(markNamedPart(makeMesh(
            'brow_bar_wire',
            makeTaperedTube(browPts, L.rBrow, 16, 8),
            matFrame
        )));

        const browPad = markNamedPart(makeMesh(
            'brow_pad_wrap',
            makeRoundedBox(L.bridgeHalfW * 3.1, 0.017 * S, 0.018 * S, 0.006 * S, 2, 2.5),
            matLeather
        ));
        browPad.position.set(0, L.browY + 0.006 * S, L.lensZ + 0.004 * S);
        frameGroup.add(browPad);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bFerrule = makeMesh(`brow_ferrule_${side}`, browFerruleGeo, matHardware);
            bFerrule.position.set(sgn * (L.bridgeHalfW * 1.55), L.browY + 0.005 * S, L.lensZ + 0.003 * S);
            bFerrule.rotation.z = Math.PI * 0.5;
            frameGroup.add(bFerrule);
        }

        medallionY = L.browY + 0.006 * S;
        medallionZ = L.lensZ + 0.013 * S;
    }

    const bridgeMedallion = markNamedPart(makeMesh(
        'bridge_medallion',
        makeRoundedBox(0.032 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.4),
        matHardware
    ));
    bridgeMedallion.position.set(0, medallionY, medallionZ);
    frameGroup.add(bridgeMedallion);

    mountSurfaceDecal('bridge_crest_decal', bridgeMedallion, matCrestDecal, [0.026 * S, 0.014 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: false
    });

    const templeOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isLeft = side === 'l';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.hingeY, L.hingeZ],
            {
                role: 'eyewear_temple_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: isLeft ? [0, 90] : [-90, 0] },
                defaultOpenRatio: foldAmount
            }
        ));

        const foldRad = isLeft
            ? foldAmount * (Math.PI * 0.45)
            : -foldAmount * (Math.PI * 0.41);
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, {
            rot: [0, foldRad, 0]
        });
        templeOffsets[side] = templeOffset;

        const lugMesh = makeMesh(
            `temple_lug_${side}`,
            makeRoundedBox(0.011 * S, 0.015 * S, 0.024 * S, 0.0035 * S, 2, 2.4),
            matFrame
        );
        lugMesh.position.set(0, 0, -0.010 * S);
        templeOffset.add(lugMesh);

        const shaftEndZ = -L.templeLen * 0.68;
        const shaftPts = [
            [0, 0, -0.014 * S],
            [0, 0.002 * S, shaftEndZ * 0.45],
            [0, 0.001 * S, shaftEndZ]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.0076 * S, 0.0068 * S, 0.0062 * S], {
            profile: 'strap',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            tubularSeg: 12,
            radialSeg: 8
        });
        templeOffset.add(markNamedPart(makeMesh(`temple_shaft_${side}`, shaftGeo, matFrame)));

        const ledStrip = makeMesh(
            `temple_led_strip_${side}`,
            makeRoundedBox(0.004 * S, 0.0045 * S, 0.032 * S, 0.0015 * S, 2, 2.4),
            matHudLed,
            false
        );
        ledStrip.position.set(sgn * 0.0048 * S, 0.0015 * S, -0.044 * S);
        templeOffset.add(ledStrip);

        const ferruleMesh = makeMesh(`temple_ferrule_${side}`, ferruleGeo, matHardware);
        ferruleMesh.position.set(0, 0.001 * S, shaftEndZ);
        ferruleMesh.rotation.x = Math.PI * 0.5;
        templeOffset.add(ferruleMesh);

        const earTipPts = [
            [0, 0.001 * S, shaftEndZ + 0.004 * S],
            [0, -0.002 * S, -L.templeLen * 0.80],
            [-sgn * 0.004 * S, -0.018 * S, -L.templeLen * 0.91],
            [-sgn * 0.010 * S, -0.044 * S, -L.templeLen * 0.98],
            [-sgn * 0.014 * S, -0.062 * S, -L.templeLen]
        ];
        const earTipGeo = makeTaperedTube(earTipPts, [0.0085 * S, 0.0098 * S, 0.0105 * S, 0.0092 * S, 0.0065 * S], {
            profile: 'round',
            tubularSeg: 14,
            radialSeg: 8
        });
        templeOffset.add(markNamedPart(makeMesh(`temple_eartip_${side}`, earTipGeo, matEarTip)));

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: templeOffset,
            center: [0, -0.018 * S, -L.templeLen * 0.5],
            halfExtents: [0.016 * S, 0.034 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_front_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.lensCenterY, L.lensZ - L.frameWrap * 0.5],
        halfExtents: [L.templeHalfW + 0.012 * S, L.lensH * 0.58, 0.032 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            frameWidth: Number((L.templeHalfW * 2).toFixed(4)),
            templeLength: Number(L.templeLen.toFixed(4)),
            lensHeight: Number(L.lensH.toFixed(4))
        }
    });
}