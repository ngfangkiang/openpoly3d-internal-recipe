// Asset: cyberpunk_visor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Flip-up wraparound HUD visor, foldable cybernetic temples, asymmetric comms pod & telemetry decal

export const meta = {
    id: 'cyberpunk_visor',
    name: 'Cyberpunk Tactical Visor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'flip_up_visor', 'foldable_temples'],
    sceneTags: ['visor', 'cyberpunk', 'wearable', 'face_wear', 'scifi', 'tactical', 'hud'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyan', options: ['neon_cyan', 'netrunner_crimson', 'ghost_stealth'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        visorDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCommsPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neon Cybernetic Hero',
            values: { colorway: 'neon_cyan', fitClearance: 1.0, visorDepth: 1.0, openAmount: 0.0, hasCommsPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Slim Fit',
            values: { colorway: 'ghost_stealth', fitClearance: 0.95, visorDepth: 0.85, openAmount: 0.0, hasCommsPod: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Netrunner Rig',
            values: { colorway: 'netrunner_crimson', fitClearance: 1.1, visorDepth: 1.25, openAmount: 0.0, hasCommsPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Flip-Up HUD',
            values: { colorway: 'neon_cyan', fitClearance: 1.05, visorDepth: 1.1, openAmount: 0.75, hasCommsPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Recon Tilt',
            values: { colorway: 'netrunner_crimson', fitClearance: 1.0, visorDepth: 1.15, openAmount: 0.25, hasCommsPod: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_street_samurai', 'neural_data_pack', 'holo_hud_wristband', 'cyber_katana'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyan', 'netrunner_crimson', 'ghost_stealth'], 'neon_cyan');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const visorDepth = clamp(options.visorDepth, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCommsPod = options.hasCommsPod !== undefined ? Boolean(options.hasCommsPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, visorDepth, openAmount, hasCommsPod, nightMode, scale: S });

    const PALETTES = {
        neon_cyan: {
            chassis: '#2C333E',
            trim: '#454F5E',
            hardware: '#B8C4D0',
            pad: '#252930',
            lens: '#147A9E',
            emissive: '#00E5FF'
        },
        netrunner_crimson: {
            chassis: '#26232B',
            trim: '#4A2C35',
            hardware: '#D4A24C',
            pad: '#221E24',
            lens: '#A61E3A',
            emissive: '#FF3B6B'
        },
        ghost_stealth: {
            chassis: '#353C45',
            trim: '#525964',
            hardware: '#8E99A6',
            pad: '#24282E',
            lens: '#2E465C',
            emissive: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_cyan;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseTempleHalfW = Math.max(0.118, clr.templeHalfW || 0.132);
    const baseTempleLen = Math.max(0.165, clr.templeLen || 0.188);
    const baseBridgeZ = Math.max(0.012, clr.bridgeZ || 0.016);

    const L = strictLayout({
        S,
        bridgeZ: baseBridgeZ * S,
        templeHalfW: baseTempleHalfW * S,
        templeLen: baseTempleLen * S,
        visorH: 0.072 * S * visorDepth,
        visorArcZ: 0.056 * S * visorDepth,
        visorThick: 0.008 * S,
        browThick: 0.020 * S,
        hingeY: 0.030 * S * visorDepth,
        hingeZ: (baseBridgeZ + 0.014) * S,
        templeY: 0.018 * S * visorDepth,
        templeZ: (baseBridgeZ - 0.002) * S,
        openRad: -openAmount * (Math.PI * 80 / 180),
        hasCommsPod
    });

    const matChassis = makeMat('mat_visor_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.52, metalness: 0.10, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_visor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.24, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_visor_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPad = makeMat('mat_visor_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_visor_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.26, transparent: true, opacity: 0.64,
        side: THREE.FrontSide, depthWrite: false, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.08
    });
    const matEmissive = makeMat('mat_visor_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.12,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_hud_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.emissive;
        ctx.fillStyle = pal.emissive;
        ctx.lineWidth = 4;

        // Outer tactical HUD corner brackets
        const mX = 28;
        const mY = 24;
        const brk = 34;
        ctx.beginPath();
        ctx.moveTo(mX, mY + brk); ctx.lineTo(mX, mY); ctx.lineTo(mX + brk, mY);
        ctx.moveTo(w - mX - brk, mY); ctx.lineTo(w - mX, mY); ctx.lineTo(w - mX, mY + brk);
        ctx.moveTo(mX, h - mY - brk); ctx.lineTo(mX, h - mY); ctx.lineTo(mX + brk, h - mY);
        ctx.moveTo(w - mX - brk, h - mY); ctx.lineTo(w - mX, h - mY); ctx.lineTo(w - mX, h - mY - brk);
        ctx.stroke();

        // Center optical reticle & horizon ticks
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, -Math.PI * 0.35, Math.PI * 0.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 34, Math.PI * 0.65, Math.PI * 1.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 88, cy); ctx.lineTo(cx - 46, cy);
        ctx.moveTo(cx + 46, cy); ctx.lineTo(cx + 88, cy);
        ctx.stroke();

        // Side telemetry bars
        ctx.globalAlpha = 0.78;
        for (let i = 0; i < 5; i++) {
            const barW = 28 + (i % 3) * 14;
            ctx.fillRect(mX + 18, h * 0.34 + i * 16, barW, 7);
            ctx.fillRect(w - mX - 18 - barW, h * 0.34 + i * 16, barW, 7);
        }
        ctx.globalAlpha = 1.0;

        // Crisp HUD label
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HUD//09', mX + 18, mY + 34, 140);
        ctx.textAlign = 'right';
        ctx.fillText('SYNC 99%', w - mX - 18, mY + 34, 150);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.08,
        transparent: true, alphaTest: 0.35,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyan;
        if (matByName.mat_visor_chassis) matByName.mat_visor_chassis.color.set(p.chassis);
        if (matByName.mat_visor_trim) matByName.mat_visor_trim.color.set(p.trim);
        if (matByName.mat_visor_hardware) matByName.mat_visor_hardware.color.set(p.hardware);
        if (matByName.mat_visor_pad) matByName.mat_visor_pad.color.set(p.pad);
        if (matByName.mat_visor_lens) matByName.mat_visor_lens.color.set(p.lens);
        if (matByName.mat_visor_emissive) {
            matByName.mat_visor_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_visor_emissive, p.emissive, 0.35);
            setNightEmissive(matByName.mat_visor_emissive, p.emissive, 1.55);
        }
        if (matByName.mat_hud_decal) {
            setDayEmissive(matByName.mat_hud_decal, p.emissive, 0.30);
            setNightEmissive(matByName.mat_hud_decal, p.emissive, 1.35);
        }
    });

    // Helper arc generator in local buildAsset scope for wraparound brow & shield
    const browArcPts = [];
    const arcSegs = 8;
    for (let i = 0; i <= arcSegs; i++) {
        const u = (i / arcSegs) * 2 - 1;
        const x = u * L.templeHalfW;
        const z = L.hingeZ + (1 - u * u) * (L.visorArcZ * 0.56);
        const y = L.hingeY + (1 - u * u) * 0.008 * S;
        browArcPts.push([x, y, z]);
    }

    // 1. Static Brow Chassis, Nose Cradle & Hinge Trunnions (on animGroup)
    const browGeo = makeLoftSurface(browArcPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.022 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.020 * S, scaleY: 0.026 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.028 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.020 * S, scaleY: 0.026 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 16, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const browBar = markNamedPart(makeMesh('brow_chassis_core', browGeo, matChassis));
    animGroup.add(browBar);

    // Top recessed telemetry louver bay (top_down polish)
    const browVent = makeMesh(
        'brow_top_vent_bay',
        makeRecessedPanel(0.105 * S, 0.012 * S, 0.022 * S, 0.004 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }),
        matTrim
    );
    browVent.position.set(0, L.hingeY + 0.017 * S, L.hingeZ + L.visorArcZ * 0.54);
    animGroup.add(browVent);

    // Rear forehead rubber cushion liner (back_34 polish)
    const linerPts = browArcPts.map(([x, y, z]) => [x * 0.86, y - 0.002 * S, z - 0.014 * S]);
    const browLiner = makeMesh('brow_inner_liner', makeTaperedTube(linerPts, 0.009 * S, 12, 8, { profile: 'd_trim', aspect: 1.2 }), matPad);
    animGroup.add(browLiner);

    // Sculpted nose-bridge cradle & ergonomic nose pads anchored at [0, 0, bridgeZ]
    const noseBridgePts = [
        [-0.032 * S, L.hingeY - 0.004 * S, L.bridgeZ + 0.022 * S],
        [-0.018 * S, 0.004 * S, L.bridgeZ + 0.010 * S],
        [0, 0.012 * S, L.bridgeZ + 0.014 * S],
        [0.018 * S, 0.004 * S, L.bridgeZ + 0.010 * S],
        [0.032 * S, L.hingeY - 0.004 * S, L.bridgeZ + 0.022 * S]
    ];
    const noseBridge = markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube(noseBridgePts, 0.006 * S, 12, 8), matHardware));
    animGroup.add(noseBridge);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const padMesh = makeMesh(`nose_pad_${tag}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.4), matPad);
        padMesh.position.set(sgn * 0.017 * S, -0.006 * S, L.bridgeZ + 0.004 * S);
        padMesh.rotation.set(0.18, sgn * 0.35, -sgn * 0.12);
        animGroup.add(padMesh);
        makeStrutBetween(
            `nose_pad_stalk_${tag}`,
            [sgn * 0.018 * S, 0.004 * S, L.bridgeZ + 0.010 * S],
            [sgn * 0.017 * S, -0.005 * S, L.bridgeZ + 0.004 * S],
            0.003 * S,
            matHardware,
            { embed: 0.004 * S, parent: animGroup }
        );
    }

    // Side hinge trunnion knuckles + machined axle pins
    const rPin = 0.007 * S;
    const pinGeo = makeLatheProfile([
        [0, -0.014 * S], [rPin, -0.014 * S], [rPin * 1.15, -0.008 * S],
        [rPin * 1.15, 0.008 * S], [rPin, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const knuckle = makeMesh(`hinge_knuckle_${tag}`, makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.006 * S, 2, 2.4), matTrim);
        knuckle.position.set(sgn * (L.templeHalfW - 0.004 * S), L.hingeY - 0.004 * S, L.hingeZ - 0.002 * S);
        animGroup.add(knuckle);

        const pin = makeMesh(`hinge_pin_${tag}`, pinGeo, matHardware);
        pin.position.set(sgn * (L.templeHalfW + 0.002 * S), L.hingeY, L.hingeZ);
        pin.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(pin);
    }

    // 2. Articulated Flip-Up Visor Assembly (frame_flip_pivot -> frame_flip_offset)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [L.openRad, 0, 0] });

    // Curved panoramic visor lens shield via makeLoftSurface
    const shieldPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = (i / 10) * 2 - 1;
        const x = u * (L.templeHalfW + 0.006 * S);
        const z = (1 - u * u) * L.visorArcZ + 0.014 * S;
        const y = -L.visorH * 0.42;
        shieldPts.push([x, y, z]);
    }
    const shieldGeo = makeLoftSurface(shieldPts, [
        { t: 0.0, profile: 'rect', scaleX: L.visorH * 0.68, scaleY: L.visorThick },
        { t: 0.22, profile: 'rect', scaleX: L.visorH * 0.96, scaleY: L.visorThick * 1.1 },
        { t: 0.5, profile: 'rect', scaleX: L.visorH * 1.04, scaleY: L.visorThick * 1.15 },
        { t: 0.78, profile: 'rect', scaleX: L.visorH * 0.96, scaleY: L.visorThick * 1.1 },
        { t: 1.0, profile: 'rect', scaleX: L.visorH * 0.68, scaleY: L.visorThick }
    ], { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const visorShield = markNamedPart(makeMesh('visor_shield_glass', shieldGeo, matLens, false));
    frameFlipOffset.add(visorShield);

    // Conformed cyberpunk HUD telemetry decal on outer front face of visor shield
    mountSurfaceDecal('visor_hud_decal', visorShield, matHudDecal, [L.templeHalfW * 1.32, L.visorH * 0.74], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        conformSegX: 14,
        conformSegY: 4,
        parent: frameFlipOffset
    });

    // Armored upper brow cowl framing the flip-up visor
    const upperBezelPts = shieldPts.map(([x, y, z], i) => {
        const u = (i / 10) * 2 - 1;
        return [x, y + L.visorH * 0.50 - Math.abs(u) * 0.008 * S, z + 0.003 * S];
    });
    const upperBezel = markNamedPart(makeMesh(
        'visor_upper_bezel',
        makeTaperedTube(upperBezelPts, 0.012 * S, 16, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }),
        matChassis
    ));
    frameFlipOffset.add(upperBezel);

    // Angular lower cheek trim with sculpted center nose notch
    const lowerTrimPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = (i / 10) * 2 - 1;
        const x = u * (L.templeHalfW + 0.004 * S);
        const notchLift = Math.exp(-u * u * 18) * 0.015 * S;
        const y = -L.visorH * 0.88 + Math.abs(u) * 0.012 * S + notchLift;
        const z = (1 - u * u) * L.visorArcZ + 0.016 * S;
        lowerTrimPts.push([x, y, z]);
    }
    const lowerTrim = makeMesh(
        'visor_lower_rim',
        makeTaperedTube(lowerTrimPts, 0.0065 * S, 16, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, -1, 0] }),
        matTrim
    );
    frameFlipOffset.add(lowerTrim);

    // Localized neon brow LED light-bars (<= 10% emissive accent)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const ledPts = [
            [sgn * 0.024 * S, -0.001 * S, L.visorArcZ + 0.018 * S],
            [sgn * (L.templeHalfW * 0.52), -0.004 * S, L.visorArcZ * 0.78 + 0.018 * S],
            [sgn * (L.templeHalfW * 0.86), -0.009 * S, L.visorArcZ * 0.34 + 0.018 * S]
        ];
        const ledBar = makeMesh(`visor_lightbar_${tag}`, makeTaperedTube(ledPts, 0.0038 * S, 10, 6), matEmissive, false);
        frameFlipOffset.add(ledBar);

        // Side alloy clamp brackets linking shield to hinge trunnions
        const clampMesh = makeMesh(`visor_side_clamp_${tag}`, makeRoundedBox(0.016 * S, 0.036 * S, 0.026 * S, 0.004 * S, 2, 2.3), matHardware);
        clampMesh.position.set(sgn * (L.templeHalfW + 0.004 * S), -0.018 * S, 0.008 * S);
        frameFlipOffset.add(clampMesh);
    }

    // Central V-shaped tactical nose-bridge sensor housing & energy core pivot
    const emblemPts = [
        [-0.022 * S, 0.014 * S], [0.022 * S, 0.014 * S],
        [0.014 * S, -0.014 * S], [0, -0.022 * S], [-0.014 * S, -0.014 * S]
    ];
    const bridgeEmblem = makeMesh('visor_bridge_emblem', makeBeveledExtrude(emblemPts, 0.012 * S, 0.003 * S, { axis: 'z' }), matTrim);
    bridgeEmblem.position.set(0, -0.004 * S, L.visorArcZ + 0.020 * S);
    frameFlipOffset.add(bridgeEmblem);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [0, -0.004 * S, L.visorArcZ + 0.027 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('core_scanner_gem', makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)), matEmissive, false);
    corePivot.add(coreGem);

    // Rear-facing inner holographic projector housing (back_34 polish)
    const hudProjector = makeMesh('visor_inner_hud_projector', makeRoundedBox(0.048 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4), matTrim);
    hudProjector.position.set(0, -0.008 * S, L.visorArcZ + 0.003 * S);
    frameFlipOffset.add(hudProjector);

    // 3. Articulated Foldable Left & Right Temple Arms (+X = Left, -X = Right)
    const templePivots = {};
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const pivotName = `temple_${tag}_pivot`;
        const tPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeZ], {
            role: `temple_fold_${tag}`,
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: tag === 'l' ? [0, 90] : [-90, 0] }
        }));
        templePivots[tag] = tPivot;

        // Hinge clevis bracket embedding into brow knuckle
        const clevis = makeMesh(`temple_hinge_clevis_${tag}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.3), matHardware);
        clevis.position.set(0, 0.002 * S, 0.006 * S);
        tPivot.add(clevis);

        // Main sculpted cybernetic temple arm extending -Z along ear plane
        const armPts = [
            [0, 0.002 * S, 0.004 * S],
            [sgn * 0.005 * S, 0.004 * S, -L.templeLen * 0.36],
            [sgn * 0.003 * S, 0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.004 * S, -0.016 * S, -L.templeLen * 0.90],
            [-sgn * 0.010 * S, -0.044 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.013 * S, 0.014 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 8, { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }),
            matChassis
        ));
        tPivot.add(armMesh);

        // Side recessed heat-sink louver panel (outer flank)
        const sideVent = makeMesh(
            `temple_recess_vent_${tag}`,
            makeRecessedPanel(0.010 * S, 0.018 * S, L.templeLen * 0.34, 0.003 * S, 0.004 * S, 0.002 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideVent.position.set(sgn * 0.010 * S, 0.003 * S, -L.templeLen * 0.36);
        tPivot.add(sideVent);

        // Localized neon status dash along temple flank
        const sideLed = makeMesh(`temple_led_strip_${tag}`, makeRoundedBox(0.004 * S, 0.004 * S, L.templeLen * 0.18, 0.0015 * S, 2, 2.2), matEmissive, false);
        sideLed.position.set(sgn * 0.014 * S, 0.003 * S, -L.templeLen * 0.36);
        tPivot.add(sideLed);

        // Over-ear ergonomic rubber grip sleeve
        const gripPts = [
            [sgn * 0.001 * S, -0.001 * S, -L.templeLen * 0.74],
            [-sgn * 0.004 * S, -0.017 * S, -L.templeLen * 0.90],
            [-sgn * 0.010 * S, -0.045 * S, -L.templeLen * 1.01]
        ];
        const earGrip = makeMesh(`temple_ear_grip_${tag}`, makeTaperedTube(gripPts, [0.011 * S, 0.010 * S, 0.008 * S], 8, 8), matPad);
        tPivot.add(earGrip);
    }

    // 4. Optional Asymmetric Cyberpunk Comms Pod (+X Left Temple) & Mini Rangefinder (-X Right Brow)
    if (L.hasCommsPod) {
        const tLeft = templePivots.l;
        const commsPod = markNamedPart(makeMesh('comms_housing_l', makeRoundedBox(0.022 * S, 0.036 * S, 0.056 * S, 0.006 * S, 2, 2.4), matTrim));
        commsPod.position.set(0.016 * S, 0.002 * S, -L.templeLen * 0.22);
        tLeft.add(commsPod);

        const rDial = 0.011 * S;
        const dialGeo = makeLatheProfile([
            [0, 0], [rDial, 0], [rDial, 0.008 * S], [rDial * 0.78, 0.011 * S], [0, 0.011 * S]
        ], 12);
        const commsDial = makeMesh('comms_dial_l', dialGeo, matHardware);
        commsDial.position.set(0.024 * S, 0.002 * S, -L.templeLen * 0.16);
        commsDial.rotation.z = -Math.PI * 0.5;
        tLeft.add(commsDial);

        const antPts = [
            [0.018 * S, 0.014 * S, -L.templeLen * 0.30],
            [0.024 * S, 0.052 * S, -L.templeLen * 0.42],
            [0.026 * S, 0.098 * S, -L.templeLen * 0.56]
        ];
        const commsAnt = markNamedPart(makeMesh('comms_antenna_l', makeTaperedTube(antPts, [0.0055 * S, 0.004 * S, 0.0022 * S], 10, 6), matHardware));
        tLeft.add(commsAnt);

        const antTip = makeMesh('comms_antenna_tip_l', makeFaceted(new THREE.OctahedronGeometry(0.005 * S, 0)), matEmissive, false);
        antTip.position.set(0.026 * S, 0.098 * S, -L.templeLen * 0.56);
        tLeft.add(antTip);

        const cablePts = [
            [0.016 * S, -0.010 * S, -L.templeLen * 0.12],
            [0.024 * S, -0.018 * S, -L.templeLen * 0.04],
            [0.006 * S, -0.004 * S, 0.006 * S]
        ];
        const commsCable = makeMesh('comms_cable_l', makeTaperedTube(cablePts, 0.0035 * S, 10, 6), matPad);
        tLeft.add(commsCable);

        // Asymmetric mini optical laser rangefinder on right upper brow corner
        const rScope = 0.008 * S;
        const scopeGeo = makeLatheProfile([
            [0, -0.012 * S], [rScope, -0.012 * S], [rScope * 1.15, 0.006 * S],
            [rScope * 0.9, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const rangefinder = makeMesh('optic_rangefinder_r', scopeGeo, matHardware);
        rangefinder.position.set(-(L.templeHalfW * 0.68), 0.006 * S, L.visorArcZ * 0.56 + 0.016 * S);
        rangefinder.rotation.x = Math.PI * 0.5;
        frameFlipOffset.add(rangefinder);

        const rfLens = makeMesh('optic_rangefinder_lens_r', makeFaceted(new THREE.OctahedronGeometry(0.005 * S, 0)), matEmissive, false);
        rfLens.position.set(-(L.templeHalfW * 0.68), 0.006 * S, L.visorArcZ * 0.56 + 0.029 * S);
        frameFlipOffset.add(rfLens);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('optic_rail', frameFlipOffset, [0, 0.014 * S, L.visorArcZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_visor_front',
        type: 'box',
        parentNode: frameFlipPivot,
        center: [0, -L.visorH * 0.40, L.visorArcZ * 0.55],
        halfExtents: [L.templeHalfW + 0.014 * S, L.visorH * 0.58, L.visorArcZ * 0.65],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l',
        type: 'box',
        parentNode: templePivots.l,
        center: [0.008 * S, -0.008 * S, -L.templeLen * 0.50],
        halfExtents: [0.022 * S, 0.028 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r',
        type: 'box',
        parentNode: templePivots.r,
        center: [-0.008 * S, -0.008 * S, -L.templeLen * 0.50],
        halfExtents: [0.020 * S, 0.028 * S, L.templeLen * 0.52],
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
        rigMetrics: {}
    });
}