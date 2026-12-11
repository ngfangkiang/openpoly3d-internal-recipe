// Asset: ballistic_shooting_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: #5 wearable_accessory (face_wear) | Rig: hinge_mechanism (foldable temple_l/r_pivot)
// Proportions: vinyl_chibi 1.75m host (headH=0.42m), wrap-around ANSI Z87+ shield, optional side shields & asymmetric HUD pod.

export const meta = {
    id: 'ballistic_shooting_glasses',
    name: 'Ballistic Shooting Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples', 'ballistic_eyepro'],
    sceneTags: ['glasses', 'ballistic', 'tactical', 'shooting', 'eyewear', 'wearable', 'face_wear', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'fde_tan', 'od_ranger', 'competition_red'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideShields: { type: 'boolean', group: 'structure', default: true },
        hasHudPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Range Amber',
            values: { colorway: 'matte_black', fitClearance: 1.0, foldAmount: 0.0, hasSideShields: true, hasHudPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Low-Profile',
            values: { colorway: 'fde_tan', fitClearance: 0.9, foldAmount: 0.8, hasSideShields: false, hasHudPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Duty Full-Shield',
            values: { colorway: 'od_ranger', fitClearance: 1.2, foldAmount: 0.0, hasSideShields: true, hasHudPod: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Optics HUD',
            values: { colorway: 'matte_black', fitClearance: 1.05, foldAmount: 0.0, hasSideShields: true, hasHudPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Competition Clay Skeet',
            values: { colorway: 'competition_red', fitClearance: 1.0, foldAmount: 0.2, hasSideShields: false, hasHudPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_hearing_earpro', 'ballistic_combat_helmet', 'range_ammo_pouch', 'tactical_rangefinder_monocle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_ranger', 'competition_red'], 'matte_black');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasSideShields = options.hasSideShields !== undefined ? Boolean(options.hasSideShields) : true;
    const hasHudPod = options.hasHudPod !== undefined ? Boolean(options.hasHudPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, foldAmount, hasSideShields, hasHudPod, nightMode, scale: S });

    const PALETTES = {
        matte_black: {
            frame: '#2D323A',
            rubber: '#1C2026',
            metal: '#7D8794',
            accent: '#E07A2B',
            lens: '#FF9E2C',
            lensOpacity: 0.56,
            hud: '#00E5FF'
        },
        fde_tan: {
            frame: '#9C8362',
            rubber: '#3C352C',
            metal: '#5E646C',
            accent: '#C49A52',
            lens: '#39414C',
            lensOpacity: 0.68,
            hud: '#FF9E2C'
        },
        od_ranger: {
            frame: '#495A44',
            rubber: '#232922',
            metal: '#6F7B76',
            accent: '#B8C458',
            lens: '#9EE2F8',
            lensOpacity: 0.44,
            hud: '#38F28A'
        },
        competition_red: {
            frame: '#B8333D',
            rubber: '#24272D',
            metal: '#B8C4D0',
            accent: '#F2C94C',
            lens: '#FF4F5E',
            lensOpacity: 0.54,
            hud: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseHalfW = Math.max(0.145, clr.templeHalfW || 0.165);
    const baseTempleLen = Math.max(0.20, clr.templeLen || 0.235);
    const baseBridgeZ = Math.max(0.018, clr.bridgeZ || 0.024);

    const L = strictLayout({
        S,
        templeHalfW: baseHalfW * S,
        templeLen: baseTempleLen * S,
        frontZ: (baseBridgeZ + 0.018) * S,
        wrapDepth: 0.056 * S,
        hingeZ: (baseBridgeZ + 0.018 - 0.056) * S,
        hingeY: 0.018 * S,
        browY: 0.044 * S,
        lensTopY: 0.042 * S,
        lensBotEyeY: -0.046 * S,
        lensBotBridgeY: 0.002 * S,
        lensBotOuterY: -0.024 * S,
        lensHalfT: 0.0036 * S,
        browH: 0.015 * S,
        browD: 0.018 * S,
        foldDegL: foldAmount * 84,
        foldDegR: foldAmount * 76
    });

    const evalArcZ = (u) => L.frontZ - L.wrapDepth * u * u;
    const evalArcX = (u) => u * L.templeHalfW;
    const evalBrowY = (u) => L.browY - 0.005 * S * u * u;
    const sgnPow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

    const matFrame = makeMat('mat_frame_polymer', 'primary_surface', {
        color: pal.frame, roughness: 0.72, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_hinge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_accent_trim', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.08
    });
    const matLens = makeMat('mat_lens_ballistic', 'glass_clear', {
        color: pal.lens,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: pal.lensOpacity,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08
    });
    const matHud = makeMat('mat_hud_emissive', 'emissive_core', {
        color: pal.hud,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.hud,
        emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.hud,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.hud,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matTempleDecal = makeCanvasDecal('mat_z87_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C22';
        ctx.fillRect(6, 10, w - 12, h - 20);
        ctx.strokeStyle = '#E5EDF5';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#F5F8FC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Z87+ MIL', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.12, transparent: true });

    const matHudReticleDecal = makeCanvasDecal('mat_hud_reticle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.42, cy);
        ctx.lineTo(cx - w * 0.16, cy);
        ctx.moveTo(cx + w * 0.16, cy);
        ctx.lineTo(cx + w * 0.42, cy);
        ctx.moveTo(cx, cy - h * 0.42);
        ctx.lineTo(cx, cy - h * 0.16);
        ctx.moveTo(cx, cy + h * 0.16);
        ctx.lineTo(cx, cy + h * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('240M', cx, h * 0.88, w * 0.8);
    }, {
        width: 256, height: 256, roughness: 0.12, metalness: 0.05, transparent: true,
        emissive: pal.hud, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        if (matByName.mat_frame_polymer) matByName.mat_frame_polymer.color.set(p.frame);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_hinge_metal) matByName.mat_hinge_metal.color.set(p.metal);
        if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(p.accent);
        if (matByName.mat_lens_ballistic) {
            matByName.mat_lens_ballistic.color.set(p.lens);
            matByName.mat_lens_ballistic.opacity = p.lensOpacity;
        }
        if (matByName.mat_hud_emissive) {
            matByName.mat_hud_emissive.color.set(p.hud);
            setDayEmissive(matByName.mat_hud_emissive, p.hud, 0.25);
            setNightEmissive(matByName.mat_hud_emissive, p.hud, 1.5);
        }
        if (matByName.mat_hud_reticle) {
            setDayEmissive(matByName.mat_hud_reticle, p.hud, 0.35);
            setNightEmissive(matByName.mat_hud_reticle, p.hud, 1.5);
        }
    });

    // ---- Primary: Wrap-Around Top Brow Bar & Ballistic Shield Lens ----
    const browPts = [];
    const browStations = [];
    const browN = 11;
    for (let i = 0; i < browN; i++) {
        const t = i / (browN - 1);
        const u = -1 + 2 * t;
        const absU = Math.abs(u);
        browPts.push([evalArcX(u), evalBrowY(u), evalArcZ(u)]);
        const centerBoost = 1.0 + 0.28 * Math.exp(-absU * absU * 14);
        const endBoost = 1.0 + 0.16 * Math.pow(absU, 3);
        browStations.push({
            t,
            profile: 'rect',
            scaleX: L.browH * centerBoost * endBoost,
            scaleY: L.browD * (1.0 + 0.15 * Math.pow(absU, 2))
        });
    }
    const browBar = markNamedPart(makeMesh('brow_bar_main', makeLoftSurface(browPts, browStations, {
        tubularSeg: lodSeg(26, 14),
        radialSeg: lodSeg(10, 8),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    }), matFrame));
    animGroup.add(browBar);

    const ridgePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = -0.78 + (1.56 * i) / 8;
        ridgePts.push([evalArcX(u), evalBrowY(u) + L.browH * 0.56, evalArcZ(u) + 0.002 * S]);
    }
    const browRidge = markNamedPart(makeMesh('brow_ridge_accent', makeTaperedTube(ridgePts, [0.004 * S, 0.0068 * S, 0.0068 * S, 0.004 * S], lodSeg(18, 10), 6, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    }), matAccent));
    animGroup.add(browRidge);

    const foamPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = -0.82 + (1.64 * i) / 8;
        foamPts.push([evalArcX(u), evalBrowY(u) - 0.002 * S, evalArcZ(u) - L.browD * 0.58]);
    }
    const browFoam = markNamedPart(makeMesh('brow_foam_gasket', makeTaperedTube(foamPts, [0.006 * S, 0.0085 * S, 0.0085 * S, 0.006 * S], lodSeg(16, 10), 8, {
        profile: 'round'
    }), matRubber));
    animGroup.add(browFoam);

    const lensUs = [-0.96, -0.82, -0.62, -0.40, -0.22, -0.10, 0.0, 0.10, 0.22, 0.40, 0.62, 0.82, 0.96];
    const lensPts = [];
    const lensStations = [];
    for (let i = 0; i < lensUs.length; i++) {
        const u = lensUs[i];
        const t = i / (lensUs.length - 1);
        const absU = Math.abs(u);
        lensPts.push([evalArcX(u), 0, evalArcZ(u) + 0.002 * S]);
        const yTop = evalBrowY(u) + 0.002 * S;
        let yBot;
        if (absU < 0.24) {
            const k = absU / 0.24;
            const s = k * k * (3 - 2 * k);
            yBot = L.lensBotBridgeY * (1 - s) + L.lensBotEyeY * s;
        } else if (absU < 0.68) {
            yBot = L.lensBotEyeY + 0.004 * S * ((absU - 0.24) / 0.44);
        } else {
            const k = (absU - 0.68) / 0.28;
            const s = k * k * (3 - 2 * k);
            yBot = (L.lensBotEyeY + 0.004 * S) * (1 - s) + L.lensBotOuterY * s;
        }
        const yMid = (yTop + yBot) * 0.5;
        const yHalf = Math.max(0.012 * S, (yTop - yBot) * 0.5);
        const prof = [];
        const nRing = 8;
        for (let k = 0; k < nRing; k++) {
            const ang = (k / nRing) * Math.PI * 2;
            const px = yMid + yHalf * sgnPow(Math.cos(ang), 0.55);
            const py = L.lensHalfT * sgnPow(Math.sin(ang), 0.55);
            prof.push([px, py]);
        }
        lensStations.push({ t, profile: prof, scaleX: 1, scaleY: 1 });
    }
    const shieldLens = markNamedPart(makeMesh('ballistic_shield_lens', makeLoftSurface(lensPts, lensStations, {
        tubularSeg: lodSeg(28, 16),
        radialSeg: 8,
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    }), matLens));
    animGroup.add(shieldLens);

    // ---- Secondary: Nose Bridge Assembly, Brow Vents & Corner Hinge Housings ----
    const noseSaddle = markNamedPart(makeMesh('nose_bridge_saddle', makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.85), matFrame));
    noseSaddle.position.set(0, 0.022 * S, L.frontZ - 0.002 * S);
    animGroup.add(noseSaddle);

    const noseLatch = markNamedPart(makeMesh('nose_clip_latch', makeRoundedBox(0.020 * S, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.3), matAccent));
    noseLatch.position.set(0, 0.024 * S, L.frontZ + 0.011 * S);
    animGroup.add(noseLatch);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const vent = makeMesh(`brow_vent_${side}`, makeRoundedBox(0.048 * S, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.3), matRubber);
        vent.position.set(sgn * L.templeHalfW * 0.42, evalBrowY(0.42) + 0.004 * S, evalArcZ(0.42) + 0.004 * S);
        vent.rotation.y = -sgn * 0.24;
        animGroup.add(vent);

        const noseArm = makeMesh(`nose_pad_arm_${side}`, makeTaperedTube([
            [sgn * 0.010 * S, 0.014 * S, L.frontZ - 0.006 * S],
            [sgn * 0.018 * S, -0.004 * S, L.frontZ - 0.020 * S]
        ], [0.0042 * S, 0.0032 * S], 8, 6), matMetal);
        animGroup.add(noseArm);

        const nosePad = markNamedPart(makeMesh(`nose_pad_${side}`, makeRoundedBox(0.012 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.5), matRubber));
        nosePad.position.set(sgn * 0.020 * S, -0.008 * S, L.frontZ - 0.024 * S);
        nosePad.rotation.set(0.14, sgn * 0.38, -sgn * 0.16);
        animGroup.add(nosePad);

        const housing = markNamedPart(makeMesh(`hinge_housing_${side}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.007 * S, 2, 2.4), matFrame));
        housing.position.set(sgn * (L.templeHalfW - 0.004 * S), L.hingeY + 0.010 * S, L.hingeZ + 0.008 * S);
        housing.rotation.y = -sgn * 0.18;
        animGroup.add(housing);

        const rivet = makeMesh(`brow_rivet_${side}`, makeLatheProfile([
            [0, -0.004 * S], [0.0055 * S, -0.004 * S], [0.0055 * S, 0.003 * S], [0.0032 * S, 0.005 * S], [0, 0.005 * S]
        ], 10), matMetal);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sgn * (L.templeHalfW * 0.88), evalBrowY(0.88) - 0.002 * S, evalArcZ(0.88) + 0.009 * S);
        rivet.rotation.y = -sgn * 0.45;
        animGroup.add(rivet);

        const knuckle = makeMesh(`hinge_knuckle_${side}`, makeLatheProfile([
            [0, -0.013 * S], [0.0085 * S, -0.013 * S], [0.0085 * S, 0.013 * S], [0, 0.013 * S]
        ], 12), matMetal);
        knuckle.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(knuckle);

        const hingePin = makeMesh(`hinge_pin_${side}`, makeRoundedBox(0.007 * S, 0.031 * S, 0.007 * S, 0.002 * S, 2, 2.2), matAccent);
        hingePin.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(hingePin);
    }

    // ---- Optional Structure 1: Ventilated Ballistic Side Shields ----
    if (hasSideShields) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const shield = markNamedPart(makeMesh(`side_shield_${side}`, makeRoundedBox(0.006 * S, 0.052 * S, 0.044 * S, 0.0025 * S, 2, 2.3), matLens));
            shield.position.set(sgn * (L.templeHalfW - 0.005 * S), -0.004 * S, L.hingeZ - 0.010 * S);
            shield.rotation.y = sgn * 0.14;
            animGroup.add(shield);

            const rim = makeMesh(`side_shield_rim_${side}`, makeTaperedTube([
                [sgn * (L.templeHalfW - 0.004 * S), 0.022 * S, L.hingeZ + 0.012 * S],
                [sgn * (L.templeHalfW - 0.003 * S), 0.018 * S, L.hingeZ - 0.030 * S],
                [sgn * (L.templeHalfW - 0.006 * S), -0.028 * S, L.hingeZ - 0.028 * S],
                [sgn * (L.templeHalfW - 0.009 * S), -0.026 * S, L.hingeZ + 0.010 * S]
            ], [0.0048 * S, 0.0045 * S, 0.0045 * S, 0.0048 * S], 12, 6), matFrame);
            animGroup.add(rim);
        }
    }

    // ---- Optional Structure 2: Asymmetric Right-Side Ballistic HUD / Rangefinder Pod ----
    if (hasHudPod) {
        const podX = -(L.templeHalfW + 0.014 * S);
        const podY = L.hingeY + 0.020 * S;
        const podZ = L.hingeZ + 0.016 * S;

        const hudPod = markNamedPart(makeMesh('hud_pod_housing', makeRoundedBox(0.024 * S, 0.024 * S, 0.046 * S, 0.006 * S, 2, 2.4), matFrame));
        hudPod.position.set(podX, podY, podZ);
        animGroup.add(hudPod);

        const hudBezel = makeMesh('hud_pod_bezel', makeRoundedBox(0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.3), matMetal);
        hudBezel.position.set(podX, podY, podZ + 0.022 * S);
        animGroup.add(hudBezel);

        const hudEmitter = makeMesh('hud_laser_lens', makeLatheProfile([
            [0, -0.004 * S], [0.0065 * S, -0.004 * S], [0.0065 * S, 0.003 * S], [0, 0.0045 * S]
        ], 12), matLens);
        hudEmitter.rotation.x = Math.PI * 0.5;
        hudEmitter.position.set(podX, podY, podZ + 0.026 * S);
        animGroup.add(hudEmitter);

        const hudLed = makeMesh('hud_status_led', makeRoundedBox(0.008 * S, 0.005 * S, 0.014 * S, 0.002 * S, 2, 2.2), matHud, false);
        hudLed.position.set(podX - 0.011 * S, podY + 0.008 * S, podZ + 0.004 * S);
        animGroup.add(hudLed);

        const prismArm = makeMesh('hud_prism_arm', makeTaperedTube([
            [podX + 0.004 * S, podY - 0.006 * S, podZ + 0.018 * S],
            [podX + 0.024 * S, podY - 0.016 * S, podZ + 0.036 * S],
            [podX + 0.046 * S, podY - 0.018 * S, podZ + 0.038 * S]
        ], [0.0045 * S, 0.0038 * S, 0.0035 * S], 10, 6), matMetal);
        animGroup.add(prismArm);

        const prismMesh = markNamedPart(makeMesh('hud_prism_combiner', makeRoundedBox(0.026 * S, 0.020 * S, 0.006 * S, 0.0025 * S, 2, 2.2), matLens));
        prismMesh.position.set(podX + 0.056 * S, podY - 0.018 * S, podZ + 0.038 * S);
        prismMesh.rotation.y = 0.24;
        animGroup.add(prismMesh);

        mountSurfaceDecal('hud_reticle_decal', prismMesh, matHudReticleDecal, [0.020 * S, 0.016 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: false
        });
    }

    // ---- Articulated Foldable Temple Arms (temple_l_pivot / temple_r_pivot) ----
    for (const [side, sgn, foldDeg] of [['l', 1, L.foldDegL], ['r', -1, -L.foldDegR]]) {
        const limitsY = side === 'l' ? [0, 90] : [-90, 0];
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY, L.hingeZ], {
            role: `temple_hinge_${side}`,
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limitsY },
            defaultOpenRatio: foldAmount
        }));

        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, {
            rot: [0, THREE.MathUtils.degToRad(foldDeg), 0]
        });

        const hingeLeaf = makeMesh(`temple_hinge_leaf_${side}`, makeRoundedBox(0.010 * S, 0.018 * S, 0.022 * S, 0.003 * S, 2, 2.3), matMetal);
        hingeLeaf.position.set(0, 0, -0.008 * S);
        templeOffset.add(hingeLeaf);

        const armPts = [
            [0, 0, -0.006 * S],
            [sgn * 0.005 * S, 0.002 * S, -L.templeLen * 0.30],
            [sgn * 0.006 * S, -0.002 * S, -L.templeLen * 0.64],
            [sgn * 0.003 * S, -0.024 * S, -L.templeLen * 0.86],
            [sgn * 0.001 * S, -0.052 * S, -L.templeLen]
        ];
        const armStations = [
            { t: 0.0, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.010 * S },
            { t: 0.28, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.009 * S },
            { t: 0.64, profile: 'rect', scaleX: 0.013 * S, scaleY: 0.008 * S },
            { t: 0.86, profile: 'rect', scaleX: 0.012 * S, scaleY: 0.008 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.011 * S, scaleY: 0.007 * S }
        ];
        const armMesh = markNamedPart(makeMesh(`temple_arm_main_${side}`, makeLoftSurface(armPts, armStations, {
            tubularSeg: lodSeg(20, 12),
            radialSeg: 8,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        }), matFrame));
        templeOffset.add(armMesh);

        const accentPlate = markNamedPart(makeMesh(`temple_accent_plate_${side}`, makeRoundedBox(0.006 * S, 0.016 * S, 0.052 * S, 0.0025 * S, 2, 2.3), matAccent));
        accentPlate.position.set(sgn * 0.007 * S, 0.001 * S, -L.templeLen * 0.24);
        templeOffset.add(accentPlate);

        mountSurfaceDecal(`temple_badge_decal_${side}`, accentPlate, matTempleDecal, [0.044 * S, 0.013 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0035 * S,
            conformToSurface: false
        });

        const earsock = markNamedPart(makeMesh(`temple_earsock_${side}`, makeTaperedTube([
            [sgn * 0.006 * S, -0.002 * S, -L.templeLen * 0.60],
            [sgn * 0.003 * S, -0.024 * S, -L.templeLen * 0.86],
            [sgn * 0.001 * S, -0.054 * S, -L.templeLen * 1.01]
        ], [0.0082 * S, 0.0088 * S, 0.0072 * S], 12, 8, { profile: 'round' }), matRubber));
        templeOffset.add(earsock);

        const lanyardEye = makeMesh(`temple_lanyard_eye_${side}`, makeRoundedBox(0.009 * S, 0.012 * S, 0.012 * S, 0.0035 * S, 2, 2.2), matMetal);
        lanyardEye.position.set(sgn * 0.001 * S, -0.057 * S, -L.templeLen * 1.02);
        templeOffset.add(lanyardEye);

        const tritDot = makeMesh(`temple_tritium_dot_${side}`, makeRoundedBox(0.004 * S, 0.005 * S, 0.012 * S, 0.0015 * S, 2, 2.1), matHud, false);
        tritDot.position.set(sgn * 0.009 * S, 0.001 * S, -L.templeLen * 0.44);
        templeOffset.add(tritDot);

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: templeOffset,
            center: [sgn * 0.004 * S, -0.018 * S, -L.templeLen * 0.50],
            halfExtents: [0.012 * S, 0.036 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- Mandatory Socket & Primary Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_glasses_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.004 * S, L.frontZ - L.wrapDepth * 0.45],
        halfExtents: [L.templeHalfW + 0.018 * S, 0.054 * S, L.wrapDepth * 0.72 + 0.015 * S],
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
            lensHeight: Number((L.lensTopY - L.lensBotEyeY).toFixed(4)),
            foldedDepth: Number((L.wrapDepth + 0.035 * S).toFixed(4))
        }
    });
}