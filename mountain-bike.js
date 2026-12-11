// Asset: mountain_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Proportions: 1.86m x 0.74m x 1.04m trail MTB, front +Z, zeroed rest-pose pivots

export const meta = {
    id: 'mountain_bike',
    name: 'Trail Mountain Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_front_fork'],
    sceneTags: ['vehicle', 'bicycle', 'mountain_bike', 'trail', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_orange', options: ['alpine_orange', 'forest_sage', 'carbon_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.16, min: 1.04, max: 1.28, step: 0.04 },
        suspensionType: { type: 'select', group: 'structure', default: 'full_suspension', options: ['full_suspension', 'hardtail'] },
        hasTrailKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Trail', values: { colorway: 'alpine_orange', accentColor: '', wheelbase: 1.16, suspensionType: 'full_suspension', hasTrailKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dirt Jumper', values: { colorway: 'forest_sage', accentColor: '', wheelbase: 1.04, suspensionType: 'hardtail', hasTrailKit: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Enduro Max', values: { colorway: 'alpine_orange', accentColor: '', wheelbase: 1.28, suspensionType: 'full_suspension', hasTrailKit: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail', values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', wheelbase: 1.20, suspensionType: 'full_suspension', hasTrailKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sage Hardtail', values: { colorway: 'forest_sage', accentColor: '#FF9E2C', wheelbase: 1.12, suspensionType: 'hardtail', hasTrailKit: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['trail_helmet', 'bike_rack_stand', 'forest_dirt_trail', 'camping_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'forest_sage', 'carbon_stealth'], 'alpine_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 1.04, 1.28, 1.16);
    const suspensionType = pick(options.suspensionType, ['full_suspension', 'hardtail'], 'full_suspension');
    const hasTrailKit = options.hasTrailKit !== undefined ? Boolean(options.hasTrailKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, suspensionType, hasTrailKit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_orange: { frame: '#E05A2B', trim: '#232830', stanchion: '#D4A24C', rim: '#2A3038', light: '#FFF3C4', bottle: '#2F6FD6', decalBg: '#E05A2B' },
        forest_sage: { frame: '#3B7A57', trim: '#22262C', stanchion: '#C89B4B', rim: '#2B3139', light: '#FF9E2C', bottle: '#E2C285', decalBg: '#3B7A57' },
        carbon_stealth: { frame: '#2E3440', trim: '#1B1F26', stanchion: '#B8C4D0', rim: '#1E232B', light: '#00E5FF', bottle: '#00E5FF', decalBg: '#2E3440' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;
    const lightHex = resolveHex(accentColor, pal.light);

    const wb = wheelbaseVal * S;
    const rWheel = 0.35 * S;
    const rearAxleZ = -wb * 0.5;
    const frontAxleZ = wb * 0.5;
    const bbZ = rearAxleZ + wb * 0.36;
    const bbY = rWheel - 0.032 * S;
    const forkTilt = 0.38;
    const headBotY = rWheel + 0.43 * S;
    const headBotZ = frontAxleZ - Math.tan(forkTilt) * (headBotY - rWheel);
    const headTopY = headBotY + 0.13 * S;
    const headTopZ = headBotZ - Math.tan(forkTilt) * 0.13 * S;
    const seatTopY = bbY + 0.44 * S;
    const seatTopZ = bbZ - 0.12 * S;
    const saddleY = seatTopY + 0.18 * S;
    const saddleZ = seatTopZ - 0.048 * S;

    const L = strictLayout({
        S, wb, rWheel, rRim: 0.285 * S, rTireTube: 0.042 * S, rHub: 0.032 * S, rRotor: 0.095 * S,
        axleY: rWheel, rearAxleZ, frontAxleZ, bbZ, bbY, forkTilt,
        headBotY, headBotZ, headTopY, headTopZ, seatTopY, seatTopZ, saddleY, saddleZ,
        forkHalfW: 0.064 * S, rearHalfW: 0.072 * S, barHalfW: 0.37 * S,
        stemTopY: headTopY + 0.055 * S, stemTopZ: headTopZ + 0.055 * S,
        isFullSusp: suspensionType === 'full_suspension',
        hasTrailKit
    });

    const matFrame = makeMat('mat_mtb_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.72,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mtb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_mtb_grip', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSaddle = makeMat('mat_mtb_saddle', 'cloth_accent', {
        color: '#282C34', roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matStanchion = makeMat('mat_mtb_stanchion', 'metal_hardware', {
        color: pal.stanchion, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAlloy = makeMat('mat_mtb_alloy', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_mtb_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mtb_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mtb_rotor', 'metal_hardware', {
        color: '#9BA5B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBottle = makeMat('mat_mtb_bottle', 'primary_surface', {
        color: pal.bottle, roughness: 0.38, metalness: 0.04
    });
    const matLight = makeMat('mat_mtb_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_mtb_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const badgeDecal = makeCanvasDecal('decal_mtb_headbadge', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.68);
        ctx.lineTo(w * 0.44, h * 0.30);
        ctx.lineTo(w * 0.56, h * 0.52);
        ctx.lineTo(w * 0.66, h * 0.36);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PEAK', w * 0.5, h * 0.84, w * 0.7);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mtb_frame) matByName.mat_mtb_frame.color.set(p.frame);
        if (matByName.mat_mtb_trim) matByName.mat_mtb_trim.color.set(p.trim);
        if (matByName.mat_mtb_stanchion) matByName.mat_mtb_stanchion.color.set(p.stanchion);
        if (matByName.mat_mtb_rim) matByName.mat_mtb_rim.color.set(p.rim);
        if (matByName.mat_mtb_bottle) matByName.mat_mtb_bottle.color.set(p.bottle);
        if (matByName.mat_mtb_headlight) {
            matByName.mat_mtb_headlight.color.set(lx);
            setDayEmissive(matByName.mat_mtb_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_mtb_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    // ---- Main Frame (Hydroformed Front Triangle + Head Tube + BB) ----
    const downTubeGeo = makeTaperedTube([
        [0, L.bbY + 0.01 * S, L.bbZ + 0.01 * S],
        [0, (L.bbY + L.headBotY) * 0.46, (L.bbZ + L.headBotZ) * 0.54],
        [0, L.headBotY + 0.015 * S, L.headBotZ - 0.01 * S]
    ], [0.028 * S, 0.030 * S, 0.026 * S], lodSeg(14, 8), lodSeg(10, 6), { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
    const topTubeGeo = makeTaperedTube([
        [0, L.seatTopY - 0.05 * S, L.seatTopZ + 0.015 * S],
        [0, (L.seatTopY + L.headTopY) * 0.50, (L.seatTopZ + L.headTopZ) * 0.52],
        [0, L.headTopY - 0.022 * S, L.headTopZ - 0.008 * S]
    ], [0.022 * S, 0.023 * S, 0.025 * S], lodSeg(12, 8), lodSeg(10, 6), { profile: 'd_trim', aspect: 1.1, normalHint: [0, 1, 0] });
    const seatTubeGeo = makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.seatTopY, L.seatTopZ]
    ], [0.024 * S, 0.021 * S], lodSeg(10, 6), lodSeg(10, 6));
    chassisPivot.add(
        markNamedPart(makeMesh('frame_down_tube', downTubeGeo, matFrame)),
        markNamedPart(makeMesh('frame_top_tube', topTubeGeo, matFrame)),
        markNamedPart(makeMesh('frame_seat_tube', seatTubeGeo, matFrame))
    );
    downTubeGeo.dispose(); topTubeGeo.dispose(); seatTubeGeo.dispose();

    const headLen = Math.hypot(L.headTopY - L.headBotY, L.headTopZ - L.headBotZ);
    const headTubeGeo = makeLatheProfile([
        [0, -headLen * 0.54], [0.031 * S, -headLen * 0.54], [0.031 * S, -headLen * 0.38],
        [0.026 * S, -headLen * 0.25], [0.026 * S, headLen * 0.25],
        [0.030 * S, headLen * 0.38], [0.030 * S, headLen * 0.54], [0, headLen * 0.54]
    ], lodSeg(14, 10));
    const headTube = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matFrame));
    headTube.position.set(0, (L.headBotY + L.headTopY) * 0.5, (L.headBotZ + L.headTopZ) * 0.5);
    headTube.rotation.x = -L.forkTilt;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    const badgePlate = makeMesh('head_badge_plate', makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim);
    badgePlate.position.set(0, (L.headBotY + L.headTopY) * 0.5, (L.headBotZ + L.headTopZ) * 0.5 + 0.027 * S);
    badgePlate.rotation.x = -L.forkTilt;
    chassisPivot.add(badgePlate);
    mountSurfaceDecal('head_badge_decal', badgePlate, badgeDecal, [0.030 * S, 0.030 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: badgePlate
    });

    const bbGeo = makeLatheProfile([
        [0, -0.044 * S], [0.030 * S, -0.044 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    bbGeo.rotateZ(Math.PI * 0.5);
    const bbShell = makeMesh('frame_bb_shell', bbGeo, matTrim);
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbGeo.dispose();

    const gusset = makeStrutBetween('frame_seat_gusset',
        [0, L.seatTopY - 0.14 * S, L.seatTopZ + 0.035 * S],
        [0, L.seatTopY - 0.03 * S, L.seatTopZ + 0.11 * S],
        0.012 * S, matFrame, { parent: chassisPivot });
    void gusset;

    const bashGuard = makeMesh('downtube_bash_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.24 * S, 0.006 * S, 2, 2.4)), matTrim);
    bashGuard.position.set(0, L.bbY + 0.055 * S, L.bbZ + 0.14 * S);
    bashGuard.rotation.x = -0.68;
    chassisPivot.add(bashGuard);

    // ---- Dropper Seatpost & Contoured Saddle ----
    const seatClamp = makeMesh('seatpost_clamp', makeRoundedBox(0.048 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.4), matTrim);
    seatClamp.position.set(0, L.seatTopY, L.seatTopZ);
    chassisPivot.add(seatClamp);
    makeStrutBetween('dropper_seatpost', [0, L.seatTopY - 0.02 * S, L.seatTopZ + 0.005 * S], [0, L.saddleY - 0.025 * S, L.saddleZ], [0.016 * S, 0.013 * S], matStanchion, { parent: chassisPivot });

    const saddleBody = markNamedPart(makeMesh('mtb_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.042 * S, 0.275 * S, 0.016 * S, 2, 2.3, 0.72)), matSaddle));
    saddleBody.position.set(0, L.saddleY, L.saddleZ + 0.01 * S);
    chassisPivot.add(saddleBody);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_rail_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.028 * S, L.saddleY - 0.028 * S, L.saddleZ - 0.08 * S],
            [sgn * 0.020 * S, L.saddleY - 0.018 * S, L.saddleZ + 0.07 * S],
            0.004 * S, matAlloy, { parent: chassisPivot });
    }

    // ---- Rear Triangle & Suspension / Hardtail Structure ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chainstayGeo = makeTaperedTube([
            [sgn * 0.036 * S, L.bbY - 0.006 * S, L.bbZ - 0.01 * S],
            [sgn * L.rearHalfW, L.bbY + 0.010 * S, (L.bbZ + L.rearAxleZ) * 0.54],
            [sgn * L.rearHalfW, L.axleY, L.rearAxleZ]
        ], [0.015 * S, 0.014 * S, 0.012 * S], lodSeg(10, 6), lodSeg(8, 6));
        chassisPivot.add(makeMesh(`chainstay_${side}`, chainstayGeo, matFrame));
        chainstayGeo.dispose();

        const seatstayTopY = L.isFullSusp ? (L.seatTopY - 0.14 * S) : (L.seatTopY - 0.055 * S);
        const seatstayTopZ = L.isFullSusp ? (L.seatTopZ + 0.03 * S) : (L.seatTopZ + 0.01 * S);
        const seatstayGeo = makeTaperedTube([
            [sgn * L.rearHalfW, L.axleY + 0.01 * S, L.rearAxleZ],
            [sgn * (L.rearHalfW * 0.85), (L.axleY + seatstayTopY) * 0.52, (L.rearAxleZ + seatstayTopZ) * 0.50],
            [sgn * 0.032 * S, seatstayTopY, seatstayTopZ]
        ], [0.011 * S, 0.012 * S, 0.013 * S], lodSeg(10, 6), lodSeg(8, 6));
        chassisPivot.add(makeMesh(`seatstay_${side}`, seatstayGeo, matFrame));
        seatstayGeo.dispose();

        const dropout = makeMesh(`rear_dropout_${side}`, makeRoundedBox(0.018 * S, 0.052 * S, 0.058 * S, 0.005 * S, 1, 2.4), matTrim);
        dropout.position.set(sgn * L.rearHalfW, L.axleY, L.rearAxleZ);
        chassisPivot.add(dropout);
    }

    const rearCaliper = makeMesh('rear_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.068 * S, 0.006 * S, 1, 2.5)), matTrim);
    rearCaliper.position.set(L.rearHalfW - 0.012 * S, L.axleY + L.rRotor * 0.78, L.rearAxleZ + L.rRotor * 0.55);
    chassisPivot.add(rearCaliper);

    if (L.isFullSusp) {
        const rockerPts = [[-0.025 * S, -0.02 * S], [0.085 * S, 0.015 * S], [0.065 * S, 0.045 * S], [-0.035 * S, 0.022 * S]];
        const rockerGeo = makeBeveledExtrude(rockerPts, 0.064 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });
        const rocker = markNamedPart(makeMesh('rear_suspension_rocker', rockerGeo, matTrim));
        rocker.position.set(0, L.seatTopY - 0.145 * S, L.seatTopZ + 0.045 * S);
        chassisPivot.add(rocker);
        rockerGeo.dispose();

        const shockA = [0, L.bbY + 0.14 * S, L.bbZ + 0.15 * S];
        const shockB = [0, L.seatTopY - 0.12 * S, L.seatTopZ + 0.095 * S];
        makeStrutBetween('rear_shock_shaft', shockA, shockB, 0.011 * S, matStanchion, { parent: chassisPivot });
        makeStrutBetween('rear_shock_body', shockA, [
            shockA[0] + (shockB[0] - shockA[0]) * 0.62,
            shockA[1] + (shockB[1] - shockA[1]) * 0.62,
            shockA[2] + (shockB[2] - shockA[2]) * 0.62
        ], 0.022 * S, matTrim, { parent: chassisPivot });

        const coilPts = [];
        const coilTurns = 5;
        const coilSamples = 26;
        const dx = shockB[0] - shockA[0], dy = shockB[1] - shockA[1], dz = shockB[2] - shockA[2];
        const len = Math.hypot(dx, dy, dz);
        const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
        const sideU = new THREE.Vector3(1, 0, 0);
        const sideV = new THREE.Vector3().crossVectors(dir, sideU).normalize();
        for (let i = 0; i <= coilSamples; i++) {
            const t = i / coilSamples;
            const u = 0.14 + t * 0.68;
            const ang = t * coilTurns * Math.PI * 2;
            const rCoil = 0.026 * S;
            coilPts.push([
                shockA[0] + dx * u + (sideU.x * Math.cos(ang) + sideV.x * Math.sin(ang)) * rCoil,
                shockA[1] + dy * u + (sideU.y * Math.cos(ang) + sideV.y * Math.sin(ang)) * rCoil,
                shockA[2] + dz * u + (sideU.z * Math.cos(ang) + sideV.z * Math.sin(ang)) * rCoil
            ]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.0055 * S, lodSeg(26, 16), 6);
        chassisPivot.add(markNamedPart(makeMesh('rear_shock_coil', coilGeo, matFrame)));
        coilGeo.dispose();
    } else {
        makeStrutBetween('hardtail_seatstay_bridge',
            [-0.048 * S, L.axleY + 0.24 * S, L.rearAxleZ + 0.14 * S],
            [0.048 * S, L.axleY + 0.24 * S, L.rearAxleZ + 0.14 * S],
            0.009 * S, matFrame, { parent: chassisPivot });
    }

    // ---- Drivetrain (Crankset, Chainring, Pedals, Chain & Rear Derailleur on -X Drive Side) ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogPts = makeCogPoints(18, 0.078 * S, 0.064 * S, 0.45);
    const chainringGeo = makeBeveledExtrude(cogPts, 0.008 * S, 0.0018 * S, { axis: 'x' });
    const chainring = markNamedPart(makeMesh('front_chainring', chainringGeo, matAlloy));
    chainring.position.set(-0.048 * S, 0, 0);
    crankPivot.add(chainring);
    chainringGeo.dispose();

    for (const [side, sgn, ang] of [['l', 1, 0], ['r', -1, Math.PI]]) {
        const armEndY = Math.sin(ang) * 0.165 * S;
        const armEndZ = Math.cos(ang) * 0.165 * S;
        makeStrutBetween(`crank_arm_${side}`, [sgn * 0.056 * S, 0, 0], [sgn * 0.072 * S, armEndY, armEndZ], [0.015 * S, 0.012 * S], matTrim, { parent: crankPivot });
        const pedal = makeMesh(`pedal_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.088 * S, 0.004 * S, 1, 2.5)), matTrim);
        pedal.position.set(sgn * 0.125 * S, armEndY, armEndZ);
        crankPivot.add(pedal);
    }

    const driveX = -0.050 * S;
    makeStrutBetween('drive_chain_top', [driveX, L.bbY + 0.068 * S, L.bbZ], [driveX, L.axleY + 0.052 * S, L.rearAxleZ], 0.0055 * S, matAlloy, { parent: chassisPivot });
    makeStrutBetween('drive_chain_bot', [driveX, L.bbY - 0.068 * S, L.bbZ], [driveX, L.axleY - 0.082 * S, L.rearAxleZ + 0.02 * S], 0.0055 * S, matAlloy, { parent: chassisPivot });

    const derailleur = markNamedPart(makeMesh('rear_derailleur', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.082 * S, 0.042 * S, 0.006 * S, 1, 2.5)), matTrim));
    derailleur.position.set(-L.rearHalfW - 0.010 * S, L.axleY - 0.058 * S, L.rearAxleZ + 0.012 * S);
    derailleur.rotation.x = 0.25;
    chassisPivot.add(derailleur);

    // ---- Front Steering Fork & Cockpit (steer_front_pivot) ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headBotY, L.headBotZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-48, 48] }
    }));

    const localAxleY = L.axleY - L.headBotY;
    const localAxleZ = L.frontAxleZ - L.headBotZ;
    const localHeadTopY = L.headTopY - L.headBotY;
    const localHeadTopZ = L.headTopZ - L.headBotZ;
    const localStemY = L.stemTopY - L.headBotY;
    const localStemZ = L.stemTopZ - L.headBotZ;

    const forkCrown = markNamedPart(makeMesh('fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.35, 0.040 * S, 0.056 * S, 0.010 * S, 2, 2.4)), matTrim));
    forkCrown.position.set(0, -0.015 * S, 0.006 * S);
    forkCrown.rotation.x = -L.forkTilt;
    steerFrontPivot.add(forkCrown);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const midY = localAxleY * 0.42;
        const midZ = localAxleZ * 0.42;
        makeStrutBetween(`fork_stanchion_${side}`, [sgn * L.forkHalfW, -0.01 * S, 0.005 * S], [sgn * L.forkHalfW, midY, midZ], 0.016 * S, matStanchion, { parent: steerFrontPivot });
        makeStrutBetween(`fork_lower_${side}`, [sgn * L.forkHalfW, midY + 0.02 * S, midZ - 0.008 * S], [sgn * L.forkHalfW, localAxleY, localAxleZ], [0.022 * S, 0.018 * S], matTrim, { parent: steerFrontPivot });
    }

    const forkArchGeo = new THREE.TorusGeometry(L.forkHalfW, 0.011 * S, 6, lodSeg(12, 8), Math.PI);
    const forkArch = makeMesh('fork_brace_arch', forkArchGeo, matTrim);
    forkArch.position.set(0, localAxleY * 0.42 + 0.01 * S, localAxleZ * 0.42 + 0.014 * S);
    forkArch.rotation.x = -L.forkTilt;
    steerFrontPivot.add(forkArch);
    forkArchGeo.dispose();

    const frontCaliper = makeMesh('front_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.054 * S, 0.064 * S, 0.006 * S, 1, 2.5)), matTrim);
    frontCaliper.position.set(L.forkHalfW - 0.012 * S, localAxleY + L.rRotor * 0.55, localAxleZ - L.rRotor * 0.72);
    steerFrontPivot.add(frontCaliper);

    // Stem, Riser Handlebar, Grips & Brake Levers
    makeStrutBetween('steerer_spacers', [0, localHeadTopY - 0.01 * S, localHeadTopZ], [0, localStemY, localStemZ - 0.042 * S], 0.018 * S, matTrim, { parent: steerFrontPivot });
    const stemBody = markNamedPart(makeMesh('handlebar_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.072 * S, 0.008 * S, 2, 2.5)), matTrim));
    stemBody.position.set(0, localStemY, localStemZ - 0.012 * S);
    steerFrontPivot.add(stemBody);

    const barGeo = makeTaperedTube([
        [-L.barHalfW, localStemY + 0.028 * S, localStemZ - 0.036 * S],
        [-L.barHalfW * 0.35, localStemY + 0.016 * S, localStemZ + 0.012 * S],
        [0, localStemY, localStemZ + 0.018 * S],
        [L.barHalfW * 0.35, localStemY + 0.016 * S, localStemZ + 0.012 * S],
        [L.barHalfW, localStemY + 0.028 * S, localStemZ - 0.036 * S]
    ], [0.012 * S, 0.015 * S, 0.017 * S, 0.015 * S, 0.012 * S], lodSeg(16, 10), lodSeg(8, 6));
    steerFrontPivot.add(markNamedPart(makeMesh('mtb_handlebar', barGeo, matTrim)));
    barGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`handlebar_grip_${side}`,
            [sgn * (L.barHalfW - 0.13 * S), localStemY + 0.024 * S, localStemZ - 0.016 * S],
            [sgn * (L.barHalfW + 0.01 * S), localStemY + 0.028 * S, localStemZ - 0.038 * S],
            0.017 * S, matGrip, { parent: steerFrontPivot });
        const lever = makeMesh(`brake_lever_${side}`, makeRoundedBox(0.088 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4), matAlloy);
        lever.position.set(sgn * (L.barHalfW - 0.16 * S), localStemY + 0.012 * S, localStemZ + 0.022 * S);
        lever.rotation.y = sgn * 0.22;
        steerFrontPivot.add(lever);
    }

    // ---- Bespoke Knobby MTB Wheel Builder ----
    const knobGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    const buildMtbWheel = (prefix, parentPivot, isRear) => {
        const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, lodSeg(10, 8), lodSeg(22, 14));
        tireGeo.rotateY(Math.PI * 0.5);
        parentPivot.add(markNamedPart(makeMesh(`${prefix}_tire`, tireGeo, matTire)));
        tireGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rRim, 0.018 * S, 8, lodSeg(20, 14));
        rimGeo.rotateY(Math.PI * 0.5);
        parentPivot.add(makeMesh(`${prefix}_rim`, rimGeo, matRim));
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rHub, -0.052 * S], [L.rHub, -0.032 * S],
            [L.rHub * 0.72, -0.026 * S], [L.rHub * 0.72, 0.026 * S],
            [L.rHub, 0.032 * S], [L.rHub, 0.052 * S], [0, 0.052 * S]
        ], lodSeg(12, 8));
        hubGeo.rotateZ(Math.PI * 0.5);
        parentPivot.add(makeMesh(`${prefix}_hub`, hubGeo, matTrim));
        hubGeo.dispose();

        const rotorPts = makeCogPoints(12, L.rRotor, L.rRotor * 0.88, 0.55);
        const rotorGeo = makeBeveledExtrude(rotorPts, 0.006 * S, 0.0012 * S, { axis: 'x' });
        const rotor = makeMesh(`${prefix}_disc_rotor`, rotorGeo, matRotor);
        rotor.position.set(0.044 * S, 0, 0);
        parentPivot.add(rotor);
        rotorGeo.dispose();

        if (isRear) {
            const casGeo = makeLatheProfile([
                [0, -0.054 * S], [0.068 * S, -0.054 * S], [0.068 * S, -0.046 * S],
                [0.056 * S, -0.046 * S], [0.056 * S, -0.038 * S],
                [0.044 * S, -0.038 * S], [0.044 * S, -0.030 * S],
                [0.032 * S, -0.030 * S], [0.032 * S, -0.022 * S], [0, -0.022 * S]
            ], lodSeg(12, 8));
            casGeo.rotateZ(Math.PI * 0.5);
            parentPivot.add(makeMesh('rear_cassette', casGeo, matRotor));
            casGeo.dispose();
        }

        const spokeCount = 10;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sideX = (i % 2 === 0 ? 1 : -1) * 0.032 * S;
            makeStrutBetween(`${prefix}_spoke_${i}`,
                [sideX, Math.sin(ang) * L.rHub * 0.85, Math.cos(ang) * L.rHub * 0.85],
                [0, Math.sin(ang + 0.16) * (L.rRim - 0.01 * S), Math.cos(ang + 0.16) * (L.rRim - 0.01 * S)],
                0.0028 * S, matAlloy, { parent: parentPivot, radialSeg: 5, shadow: false });
        }

        const knobCount = 16;
        for (let i = 0; i < knobCount; i++) {
            const ang = (i / knobCount) * Math.PI * 2;
            const rOut = L.rWheel - 0.005 * S;
            const knob = makeMesh(`${prefix}_knob_${i}`, knobGeo, matTire, false);
            knob.position.set(0, Math.sin(ang) * rOut, Math.cos(ang) * rOut);
            knob.rotation.x = -ang;
            parentPivot.add(knob);
        }
    };

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, localAxleY, localAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildMtbWheel('wheel_front', wheelFrontPivot, false);

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.axleY, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildMtbWheel('wheel_rear', wheelRearPivot, true);
    knobGeo.dispose();

    // ---- Optional Trail Kit (Fenders, Water Bottle, Night Lights) ----
    if (L.hasTrailKit) {
        const rearFenderGeo = makeTaperedTube([
            [0, L.axleY + L.rWheel + 0.042 * S, L.rearAxleZ + 0.18 * S],
            [0, L.axleY + L.rWheel + 0.072 * S, L.rearAxleZ - 0.04 * S],
            [0, L.axleY + L.rWheel + 0.040 * S, L.rearAxleZ - 0.28 * S]
        ], [0.036 * S, 0.042 * S, 0.038 * S], lodSeg(10, 6), 8, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
        chassisPivot.add(markNamedPart(makeMesh('rear_mudguard', rearFenderGeo, matTrim)));
        rearFenderGeo.dispose();

        const frontFenderGeo = makeTaperedTube([
            [0, localAxleY + L.rWheel + 0.035 * S, localAxleZ - 0.16 * S],
            [0, localAxleY + L.rWheel + 0.055 * S, localAxleZ + 0.02 * S],
            [0, localAxleY + L.rWheel + 0.028 * S, localAxleZ + 0.22 * S]
        ], [0.038 * S, 0.044 * S, 0.034 * S], lodSeg(10, 6), 8, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0] });
        steerFrontPivot.add(markNamedPart(makeMesh('front_mudguard', frontFenderGeo, matTrim)));
        frontFenderGeo.dispose();

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.015 * S], [0.036 * S, 0.145 * S],
            [0.026 * S, 0.165 * S], [0.026 * S, 0.185 * S], [0.014 * S, 0.195 * S], [0, 0.195 * S]
        ], lodSeg(12, 8));
        const bottle = markNamedPart(makeMesh('frame_water_bottle', bottleGeo, matBottle));
        bottle.position.set(0, L.bbY + 0.15 * S, L.bbZ + 0.12 * S);
        bottle.rotation.x = 0.72;
        chassisPivot.add(bottle);
        bottleGeo.dispose();

        const hlHousing = makeMesh('trail_headlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.040 * S, 0.072 * S, 0.010 * S, 2, 2.4)), matTrim);
        hlHousing.position.set(0, localStemY + 0.036 * S, localStemZ + 0.038 * S);
        const hlLens = makeMesh('trail_headlight_lens', makeRoundedBox(0.052 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.6), matLight, false);
        hlLens.position.set(0, localStemY + 0.036 * S, localStemZ + 0.074 * S);
        steerFrontPivot.add(hlHousing, hlLens);

        const tlHousing = makeMesh('trail_taillight_housing', makeRoundedBox(0.028 * S, 0.056 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
        tlHousing.position.set(0, L.saddleY - 0.065 * S, L.saddleZ - 0.032 * S);
        const tlLens = makeMesh('trail_taillight_lens', makeRoundedBox(0.020 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(0, L.saddleY - 0.065 * S, L.saddleZ - 0.046 * S);
        chassisPivot.add(tlHousing, tlLens);
    }

    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.03 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('saddlebag_l', chassisPivot, [0, L.saddleY - 0.045 * S, L.saddleZ - 0.10 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_mtb_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}