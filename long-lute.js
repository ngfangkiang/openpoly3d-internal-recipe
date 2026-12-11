// Asset: long_lute | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Pear-bodied ribbed long-necked lute with pierced rosette, fretted neck, angled pegbox & stage cradle stand.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'long_lute',
    name: 'Long Lute',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'acoustic_lute', 'display_stand'],
    sceneTags: ['lute', 'long_lute', 'instrument', 'music', 'stage', 'bard', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spruce_walnut', options: ['spruce_walnut', 'ebony_gilded', 'crimson_bard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        courseCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spruce & Walnut Stage Lute', values: { colorway: 'spruce_walnut', accentColor: '', neckLength: 0.78, courseCount: 6, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bard Lute', values: { colorway: 'crimson_bard', accentColor: '', neckLength: 0.62, courseCount: 4, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Theorbo', values: { colorway: 'ebony_gilded', accentColor: '', neckLength: 0.96, courseCount: 8, hasDisplayStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Recital', values: { colorway: 'spruce_walnut', accentColor: '#FF9E2C', neckLength: 0.84, courseCount: 6, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gallery Plinth Lute', values: { colorway: 'ebony_gilded', accentColor: '#00E5FF', neckLength: 0.90, courseCount: 8, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_music_stand', 'stage_cello_cradle', 'concert_harp_grand', 'bard_travel_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spruce_walnut', 'ebony_gilded', 'crimson_bard'], 'spruce_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.62, 0.96, 0.78);
    const rawCourses = clampInt(options.courseCount, 4, 8, 6);
    const courseCount = rawCourses % 2 === 0 ? rawCourses : clampInt(rawCourses + 1, 4, 8, 6);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, courseCount, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spruce_walnut: {
            soundboard: '#E2C285', bowlDark: '#6E4726', bowlLight: '#B47E4A',
            ebony: '#2C2623', brass: '#D4A24C', velvet: '#8E2936', ivory: '#FFF6E5', glow: '#FF9E2C'
        },
        ebony_gilded: {
            soundboard: '#D8B47C', bowlDark: '#262328', bowlLight: '#5C4433',
            ebony: '#1A181C', brass: '#E6B85C', velvet: '#244A7C', ivory: '#F5EFE2', glow: '#00E5FF'
        },
        crimson_bard: {
            soundboard: '#E6C994', bowlDark: '#7C2932', bowlLight: '#B85A42',
            ebony: '#302424', brass: '#D4A24C', velvet: '#2F6F4E', ivory: '#FFF5E1', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spruce_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: 0.44 * S,
        bodyW: 0.30 * S,
        bowlD: 0.165 * S,
        topThick: 0.014 * S,
        neckL: neckLength * S,
        neckBaseW: 0.056 * S,
        neckTopW: 0.040 * S,
        neckBaseD: 0.032 * S,
        neckTopD: 0.022 * S,
        fbThick: 0.008 * S,
        pegboxW: 0.048 * S,
        pegboxH: (0.115 + (courseCount - 4) * 0.018) * S,
        pegboxD: 0.038 * S,
        rosetteY: 0.44 * 0.53 * S,
        rRosette: 0.30 * 0.215 * S,
        bridgeY: 0.44 * 0.21 * S,
        bridgeW: 0.135 * S,
        rEndPin: 0.014 * S,
        rPlinth: 0.115 * S,
        plinthH: 0.042 * S,
        luteLiftY: hasDisplayStand ? 0.135 * S : 0.044 * S,
        luteTiltX: hasDisplayStand ? -0.145 : 0.0,
        luteOffsetZ: hasDisplayStand ? 0.032 * S : 0.0,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
    });

    const matSoundboard = makeMat('mat_lute_soundboard', 'wood_natural', { color: pal.soundboard, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matBowlDark = makeMat('mat_lute_bowl_dark', 'wood_natural', { color: pal.bowlDark, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matBowlLight = makeMat('mat_lute_bowl_light', 'wood_natural', { color: pal.bowlLight, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matEbony = makeMat('mat_lute_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.50, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matVelvet = makeMat('mat_lute_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIvory = makeMat('mat_lute_ivory', 'stone_mineral', { color: pal.ivory, roughness: 0.42, metalness: 0.02 });
    const matRubber = makeMat('mat_lute_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_lute_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRosette = makeCanvasDecal('mat_lute_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B1410';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D9B16B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.93, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F2D8A0';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        const petals = 12;
        ctx.strokeStyle = '#E0B974';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < petals; i++) {
            const a = (i / petals) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.44;
            const py = cy + Math.sin(a) * rad * 0.44;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.30, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFF0C8';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rr = i % 2 === 0 ? rad * 0.42 : rad * 0.20;
            const x = cx + Math.cos(a) * rr;
            const y = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spruce_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_soundboard) matByName.mat_lute_soundboard.color.set(p.soundboard);
        if (matByName.mat_lute_bowl_dark) matByName.mat_lute_bowl_dark.color.set(p.bowlDark);
        if (matByName.mat_lute_bowl_light) matByName.mat_lute_bowl_light.color.set(p.bowlLight);
        if (matByName.mat_lute_ebony) matByName.mat_lute_ebony.color.set(p.ebony);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_velvet) matByName.mat_lute_velvet.color.set(p.velvet);
        if (matByName.mat_lute_ivory) matByName.mat_lute_ivory.color.set(p.ivory);
        if (matByName.mat_lute_glow) {
            matByName.mat_lute_glow.color.set(g);
            setDayEmissive(matByName.mat_lute_glow, g, 0.15);
            setNightEmissive(matByName.mat_lute_glow, g, 1.45);
        }
    });

    const evalPearHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const sinShape = Math.sin(Math.pow(t, 0.78) * Math.PI);
        const w = L.bodyW * 0.50 * Math.pow(Math.max(0, sinShape), 0.86);
        const neckShoulder = t > 0.78 ? ((t - 0.78) / 0.22) * (L.neckBaseW * 0.52) : 0;
        return Math.max(0.010 * S, Math.max(w, neckShoulder));
    };

    const evalBowlDepth = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const sinShape = Math.sin(Math.pow(t, 0.76) * Math.PI);
        return Math.max(0.014 * S, L.bowlD * Math.pow(Math.max(0, sinShape), 0.78));
    };

    const luteGroup = markNamedPart(makeGroup('lute_instrument_group'));
    luteGroup.position.set(0, L.luteLiftY, L.luteOffsetZ);
    luteGroup.rotation.set(L.luteTiltX, 0, 0);
    animGroup.add(luteGroup);

    // 1. Primary Soundboard & Purfling Rim (Pear Contour)
    const pearPts = [];
    const pearSteps = 28;
    for (let i = 0; i < pearSteps; i++) {
        const a = (i / pearSteps) * Math.PI * 2;
        const u = 0.5 - 0.5 * Math.cos(a);
        const halfW = evalPearHalfW(u);
        const px = Math.sin(a) >= 0 ? halfW * Math.sin(a) : halfW * Math.sin(a);
        const s = Math.sin(a);
        const xVal = s === 0 ? 0 : (s > 0 ? 1 : -1) * halfW * Math.min(1, Math.abs(s) * 1.02);
        pearPts.push([xVal, u * L.bodyH]);
    }
    const purflingPts = pearPts.map(([px, py]) => [px * 1.028, (py - L.bodyH * 0.5) * 1.018 + L.bodyH * 0.5]);

    const purflingMesh = makeMesh(
        'lute_purfling_rim',
        bakeConvexEdgeHighlight(makeBeveledExtrude(purflingPts, L.topThick * 0.92, 0.004 * S, { axis: 'z', bevelSegments: 2 })),
        matEbony
    );
    purflingMesh.position.set(0, 0, L.topThick * 0.42);

    const soundboardMesh = markNamedPart(makeMesh(
        'lute_soundboard',
        bakeConvexEdgeHighlight(makeBeveledExtrude(pearPts, L.topThick, 0.004 * S, { axis: 'z', bevelSegments: 2 })),
        matSoundboard
    ));
    soundboardMesh.position.set(0, 0, L.topThick * 0.56);
    luteGroup.add(purflingMesh, soundboardMesh);

    // 2. Vaulted Pear Bowl Core (-Z Back) + 7 Alternating Luthier Stave Ribs
    const dHalfProfile = [];
    const dSeg = 14;
    for (let i = 0; i <= dSeg; i++) {
        const ang = (i / dSeg) * Math.PI;
        dHalfProfile.push([Math.cos(ang), Math.sin(ang)]);
    }
    const bowlPath = [];
    const bowlStations = [];
    const bowlSteps = 12;
    for (let i = 0; i <= bowlSteps; i++) {
        const u = i / bowlSteps;
        const yVal = 0.008 * S + u * (L.bodyH - 0.016 * S);
        bowlPath.push([0, yVal, 0]);
        bowlStations.push({
            t: u,
            profile: dHalfProfile,
            scaleX: evalPearHalfW(u) * 0.99,
            scaleY: evalBowlDepth(u)
        });
    }
    const bowlCore = markNamedPart(makeMesh(
        'lute_vaulted_bowl',
        makeLoftSurface(bowlPath, bowlStations, { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true }),
        matBowlDark
    ));
    luteGroup.add(bowlCore);

    const ribCount = 7;
    for (let r = 0; r < ribCount; r++) {
        const frac = (r - (ribCount - 1) * 0.5) / ((ribCount - 1) * 0.5);
        const phi = frac * (Math.PI * 0.43);
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 10; k++) {
            const u = 0.03 + (k / 10) * 0.94;
            const yVal = u * L.bodyH;
            const hw = evalPearHalfW(u);
            const dp = evalBowlDepth(u);
            ribPts.push([hw * Math.sin(phi), yVal, -dp * Math.cos(phi) - 0.0015 * S]);
            ribRadii.push(Math.max(0.0045 * S, 0.013 * S * Math.sin(u * Math.PI) + 0.004 * S));
        }
        const ribMat = r % 2 === 0 ? matBowlLight : matBowlDark;
        const ribMesh = makeMesh(
            `lute_stave_rib_${r + 1}`,
            makeTaperedTube(ribPts, ribRadii, 12, 6, { profile: 'd_trim', aspect: 0.52, normalHint: [Math.sin(phi), 0, -Math.cos(phi)] }),
            ribMat
        );
        luteGroup.add(ribMesh);
    }

    // Carved End-Clasp & Brass End-Pin at Bottom of Bowl
    const endClasp = makeMesh(
        'lute_end_clasp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.044 * S, 0.010 * S, 2, L.smoothness)),
        matEbony
    );
    endClasp.position.set(0, 0.012 * S, -0.014 * S);
    const endPinGeo = makeLatheProfile([[0, 0], [L.rEndPin * 0.9, 0.003 * S], [L.rEndPin, 0.012 * S], [L.rEndPin * 0.65, 0.022 * S], [0, 0.026 * S]], 10);
    const endPin = makeMesh('lute_end_pin', endPinGeo, matBrass);
    endPin.rotation.x = Math.PI;
    endPin.position.set(0, 0.006 * S, -0.006 * S);
    luteGroup.add(endClasp, endPin);

    // 3. Soundboard Hero Details: Pierced Rosette, Bridge, Saddle & Pickguard
    const frontZ = L.topThick * 1.06;
    const rosetteBezelGeo = makeLatheProfile([
        [0, 0], [L.rRosette * 1.12, 0], [L.rRosette * 1.12, 0.007 * S],
        [L.rRosette * 0.96, 0.009 * S], [L.rRosette * 0.90, 0.004 * S], [0, 0.004 * S]
    ], 20);
    const rosetteBezel = markNamedPart(makeMesh('lute_rosette_bezel', rosetteBezelGeo, matBrass));
    rosetteBezel.rotation.x = Math.PI * 0.5;
    rosetteBezel.position.set(0, L.rosetteY, frontZ - 0.002 * S);

    const rosetteGlowCore = makeMesh('lute_rosette_glow_core', new THREE.CylinderGeometry(L.rRosette * 0.86, L.rRosette * 0.86, 0.005 * S, 16), matGlow, false);
    rosetteGlowCore.rotation.x = Math.PI * 0.5;
    rosetteGlowCore.position.set(0, L.rosetteY, frontZ + 0.001 * S);

    const rosetteBacking = makeMesh('lute_rosette_plate', new THREE.CylinderGeometry(L.rRosette * 0.93, L.rRosette * 0.93, 0.004 * S, 18), matEbony);
    rosetteBacking.rotation.x = Math.PI * 0.5;
    rosetteBacking.position.set(0, L.rosetteY, frontZ + 0.0025 * S);
    luteGroup.add(rosetteBezel, rosetteGlowCore, rosetteBacking);

    const rosetteDiam = L.rRosette * 1.80;
    mountSurfaceDecal('lute_rosette_decal', rosetteBacking, matRosette, [rosetteDiam, rosetteDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: luteGroup
    });

    const bridgeMesh = markNamedPart(makeMesh(
        'lute_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.022 * S, 0.016 * S, 0.005 * S, 2, L.smoothness)),
        matEbony
    ));
    bridgeMesh.position.set(0, L.bridgeY, frontZ + 0.006 * S);

    const saddleMesh = makeMesh('lute_bridge_saddle', makeRoundedBox(L.bridgeW * 0.82, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.5), matIvory);
    saddleMesh.position.set(0, L.bridgeY + 0.004 * S, frontZ + 0.014 * S);
    luteGroup.add(bridgeMesh, saddleMesh);

    const moustachePts = [[-0.022 * S, -0.005 * S], [0.004 * S, -0.009 * S], [0.024 * S, 0.004 * S], [0.016 * S, 0.011 * S], [-0.016 * S, 0.007 * S]];
    const moustacheGeo = makeBeveledExtrude(moustachePts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`lute_bridge_wing_${sgn > 0 ? 'l' : 'r'}`, moustacheGeo, matEbony);
        wing.position.set(sgn * (L.bridgeW * 0.5 + 0.014 * S), L.bridgeY, frontZ + 0.003 * S);
        if (sgn < 0) wing.rotation.y = Math.PI;
        luteGroup.add(wing);
    }
    moustacheGeo.dispose();

    const pickguard = makeMesh('lute_pickguard', makeRoundedBox(0.068 * S, 0.026 * S, 0.004 * S, 0.008 * S, 1, 2.4), matBowlDark);
    pickguard.position.set(-0.045 * S, L.rosetteY - L.rRosette - 0.024 * S, frontZ + 0.0015 * S);
    pickguard.rotation.z = 0.24;
    luteGroup.add(pickguard);

    // 4. Sculpted Neck-Heel, Long Neck Shaft, Fingerboard, Frets & Bone Nut
    const neckStartY = L.bodyH - 0.028 * S;
    const nutY = L.bodyH + L.neckL;
    const heelCollar = makeMesh(
        'lute_neck_heel_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.neckBaseW * 1.24, 0.036 * S, L.neckBaseD * 1.55, 0.009 * S, 2, L.smoothness)),
        matBrass
    );
    heelCollar.position.set(0, L.bodyH - 0.004 * S, -L.neckBaseD * 0.35);
    luteGroup.add(heelCollar);

    const neckPath = [
        [0, neckStartY, 0],
        [0, L.bodyH + L.neckL * 0.45, 0],
        [0, nutY + 0.008 * S, 0]
    ];
    const neckStations = [
        { t: 0.0, profile: dHalfProfile, scaleX: L.neckBaseW * 0.54, scaleY: L.neckBaseD * 1.12 },
        { t: 0.45, profile: dHalfProfile, scaleX: (L.neckBaseW + L.neckTopW) * 0.25, scaleY: (L.neckBaseD + L.neckTopD) * 0.50 },
        { t: 1.0, profile: dHalfProfile, scaleX: L.neckTopW * 0.50, scaleY: L.neckTopD }
    ];
    const neckShaft = markNamedPart(makeMesh(
        'lute_long_neck',
        makeLoftSurface(neckPath, neckStations, { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true }),
        matBowlDark
    ));
    luteGroup.add(neckShaft);

    const fbStartY = L.bodyH - 0.036 * S;
    const fbLen = nutY - fbStartY;
    const fingerboard = markNamedPart(makeMesh(
        'lute_fingerboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.neckBaseW * 0.88, fbLen, L.fbThick, 0.003 * S, 2, 2.5, L.neckTopW / L.neckBaseW)),
        matEbony
    ));
    fingerboard.position.set(0, fbStartY + fbLen * 0.5, L.topThick * 0.55 + L.fbThick * 0.45);
    luteGroup.add(fingerboard);

    const fbFrontZ = L.topThick * 0.55 + L.fbThick * 0.92;
    const fretCount = 10;
    for (let f = 1; f <= fretCount; f++) {
        const frac = 1.0 - Math.pow(0.925, f * 1.45);
        const fy = nutY - frac * (L.neckL * 0.88);
        const uNeck = clamp((fy - fbStartY) / fbLen, 0, 1, 0.5);
        const fw = (L.neckBaseW * (1 - uNeck) + L.neckTopW * uNeck) * 0.86;
        const fret = makeMesh(`lute_fret_${f}`, makeRoundedBox(fw, 0.0032 * S, 0.0036 * S, 0.001 * S, 1, 2.4), matBrass);
        fret.position.set(0, fy, fbFrontZ + 0.0015 * S);
        luteGroup.add(fret);
    }

    const nutMesh = markNamedPart(makeMesh(
        'lute_bone_nut',
        makeRoundedBox(L.neckTopW * 0.92, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4),
        matIvory
    ));
    nutMesh.position.set(0, nutY + 0.002 * S, fbFrontZ + 0.003 * S);
    luteGroup.add(nutMesh);

    // 5. Angled Pegbox, Dynamic Tuning Pegs (4/6/8), Scroll Finial & Asymmetric Bard Ribbon
    const pegboxGroup = markNamedPart(makeGroup('lute_pegbox_group'));
    pegboxGroup.position.set(0, nutY + 0.002 * S, 0);
    pegboxGroup.rotation.set(-0.24, 0, 0);
    luteGroup.add(pegboxGroup);

    const pegboxChannel = markNamedPart(makeMesh(
        'lute_pegbox_body',
        makeRecessedPanel(L.pegboxW, L.pegboxH, L.pegboxD, 0.010 * S, L.pegboxD * 0.62, 0.004 * S, { upAxis: '+z' }),
        matBowlDark
    ));
    pegboxChannel.position.set(0, L.pegboxH * 0.5, -L.pegboxD * 0.18);
    pegboxGroup.add(pegboxChannel);

    const rPeg = 0.010 * S;
    const pegGeo = makeLatheProfile([
        [0, 0], [0.004 * S, 0.002 * S], [0.0045 * S, 0.044 * S],
        [rPeg * 0.72, 0.052 * S], [rPeg * 1.18, 0.064 * S], [rPeg * 0.92, 0.078 * S], [0, 0.082 * S]
    ], 10);
    const pegCollarGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.007 * S], [0, 0.007 * S]], 8);

    const pairsCount = courseCount / 2;
    for (let i = 0; i < pairsCount; i++) {
        const frac = (i + 0.5) / pairsCount;
        const py = L.pegboxH * (0.14 + frac * 0.72);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const peg = makeMesh(`lute_peg_${sideTag}_${i + 1}`, pegGeo, matEbony);
            peg.position.set(sgn * (L.pegboxW * 0.20), py + (sgn > 0 ? 0.004 * S : -0.004 * S), -L.pegboxD * 0.18);
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            const col = makeMesh(`lute_peg_collar_${sideTag}_${i + 1}`, pegCollarGeo, matBrass);
            col.position.set(sgn * (L.pegboxW * 0.48), py + (sgn > 0 ? 0.004 * S : -0.004 * S), -L.pegboxD * 0.18);
            col.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            pegboxGroup.add(peg, col);
        }
    }
    pegGeo.dispose();
    pegCollarGeo.dispose();

    const scrollPts = [
        [-0.018 * S, 0], [0.018 * S, 0], [0.022 * S, 0.032 * S],
        [0.012 * S, 0.056 * S], [-0.010 * S, 0.062 * S], [-0.024 * S, 0.044 * S], [-0.020 * S, 0.018 * S]
    ];
    const scrollFinial = markNamedPart(makeMesh(
        'lute_scroll_finial',
        bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, L.pegboxW * 0.74, 0.004 * S, { axis: 'x', bevelSegments: 2 })),
        matBowlLight
    ));
    scrollFinial.position.set(0, L.pegboxH - 0.004 * S, -L.pegboxD * 0.18);

    const finialGem = makeMesh('lute_finial_gem', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matGlow, false);
    finialGem.position.set(0, L.pegboxH + 0.032 * S, -L.pegboxD * 0.18 + 0.012 * S);
    pegboxGroup.add(scrollFinial, finialGem);

    // Asymmetric Bard Silk Ribbon Tassel tied below Pegbox
    const ribbonKnot = makeMesh('lute_ribbon_knot', makeRoundedBox(L.neckTopW * 1.18, 0.016 * S, L.neckTopD * 1.38, 0.005 * S, 1, 2.4), matVelvet);
    ribbonKnot.position.set(0, nutY - 0.014 * S, -L.neckTopD * 0.25);
    const ribbonPts = [
        [-L.neckTopW * 0.45, nutY - 0.016 * S, -0.005 * S],
        [-L.neckTopW * 0.85, nutY - 0.065 * S, 0.008 * S],
        [-L.neckTopW * 1.12, nutY - 0.135 * S, -0.006 * S],
        [-L.neckTopW * 0.96, nutY - 0.205 * S, 0.004 * S]
    ];
    const bardRibbon = markNamedPart(makeMesh(
        'lute_bard_ribbon',
        makeTaperedTube(ribbonPts, [0.008 * S, 0.011 * S, 0.013 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] }),
        matVelvet
    ));
    const ribbonBead = makeMesh('lute_ribbon_bead', new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass);
    ribbonBead.position.set(-L.neckTopW * 0.62, nutY - 0.034 * S, 0.002 * S);
    luteGroup.add(ribbonKnot, bardRibbon, ribbonBead);

    // 6. Taut Metallic Strings (courseCount strands from Bridge Saddle to Nut)
    const stringZ = fbFrontZ + 0.007 * S;
    const bridgeSpan = L.bridgeW * 0.66;
    const nutSpan = L.neckTopW * 0.66;
    for (let s = 0; s < courseCount; s++) {
        const frac = courseCount > 1 ? s / (courseCount - 1) - 0.5 : 0;
        const xBot = frac * bridgeSpan;
        const xTop = frac * nutSpan;
        makeStrutBetween(
            `lute_string_${s + 1}`,
            [xBot, L.bridgeY + 0.004 * S, stringZ],
            [xTop, nutY + 0.003 * S, stringZ],
            0.0014 * S,
            matBrass,
            { parent: luteGroup, embed: 0.002 * S, radialSeg: 5, shadow: false }
        );
    }

    // 7. Stage Display Stand (A-Frame Wooden Cradle) vs Compact Floor Display Plinth
    const standGroup = markNamedPart(makeGroup('lute_stand_group'));
    animGroup.add(standGroup);

    if (hasDisplayStand) {
        const footGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.017 * S, 0.012 * S], [0.013 * S, 0.022 * S], [0, 0.024 * S]], 10);
        const frontLegBotZ = 0.095 * S;
        const frontLegTopY = 0.54 * S;
        const frontLegTopZ = -0.105 * S;
        const rearFootZ = -0.255 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.165 * S;
            const tx = sgn * 0.048 * S;
            makeStrutBetween(`stand_front_leg_${tag}`, [bx, 0.012 * S, frontLegBotZ], [tx, frontLegTopY, frontLegTopZ], [0.015 * S, 0.012 * S], matBowlDark, { parent: standGroup, embed: 0.010 * S });

            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
            foot.position.set(bx, 0, frontLegBotZ);
            standGroup.add(foot);

            // Forward-swept lower cradle arm + plush velvet cushion
            const armStartY = 0.155 * S;
            const armStartX = sgn * 0.132 * S;
            const armStartZ = 0.040 * S;
            const armTipZ = 0.145 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [armStartX, armStartY, armStartZ], [armStartX * 0.86, armStartY - 0.012 * S, armTipZ], 0.012 * S, matBowlDark, { parent: standGroup, embed: 0.012 * S });

            const cushion = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.036 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, L.smoothness), matVelvet);
            cushion.position.set(armStartX * 0.90, armStartY + 0.004 * S, (armStartZ + armTipZ) * 0.52);
            cushion.rotation.set(-0.10, sgn * -0.12, sgn * 0.18);
            standGroup.add(cushion);
        }

        // Rear tripod support leg + brass hinge + lower spreader bar
        makeStrutBetween('stand_rear_leg', [0, 0.49 * S, frontLegTopZ - 0.012 * S], [0, 0.012 * S, rearFootZ], [0.013 * S, 0.015 * S], matBowlDark, { parent: standGroup, embed: 0.010 * S });
        const rearFoot = makeMesh('stand_foot_rear', footGeo, matRubber);
        rearFoot.position.set(0, 0, rearFootZ);
        standGroup.add(rearFoot);
        footGeo.dispose();

        const hingeKnuckle = makeMesh('stand_brass_hinge', makeRoundedBox(0.058 * S, 0.032 * S, 0.034 * S, 0.008 * S, 2, L.smoothness), matBrass);
        hingeKnuckle.position.set(0, 0.505 * S, frontLegTopZ - 0.005 * S);

        const lowerCrossbar = makeMesh('stand_lower_crossbar', makeRoundedBox(0.255 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, L.smoothness), matBowlLight);
        lowerCrossbar.position.set(0, 0.165 * S, 0.032 * S);

        const rearSpreader = makeStrutBetween('stand_rear_spreader', [0, 0.165 * S, 0.032 * S], [0, 0.165 * S, -0.195 * S], 0.009 * S, matBrass, { parent: standGroup, embed: 0.012 * S });

        const yokeBar = markNamedPart(makeMesh('stand_neck_yoke', makeRoundedBox(0.115 * S, 0.030 * S, 0.032 * S, 0.009 * S, 2, L.smoothness), matBowlDark));
        yokeBar.position.set(0, frontLegTopY, frontLegTopZ);
        const yokePad = makeMesh('stand_neck_pad', makeRoundedBox(0.072 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, L.smoothness), matVelvet);
        yokePad.position.set(0, frontLegTopY + 0.004 * S, frontLegTopZ + 0.018 * S);

        standGroup.add(hingeKnuckle, lowerCrossbar, yokeBar, yokePad);
        void rearSpreader;
    } else {
        const plinthGeo = makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.02, 0.010 * S],
            [L.rPlinth * 0.90, L.plinthH * 0.72], [L.rPlinth * 0.82, L.plinthH], [0, L.plinthH]
        ], 20);
        const plinthMesh = markNamedPart(makeMesh('lute_floor_plinth', plinthGeo, matBowlDark));
        const plinthRingGeo = makeLatheProfile([
            [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth * 0.96, 0.008 * S], [0, 0.008 * S]
        ], 20);
        const plinthRing = makeMesh('lute_plinth_brass_ring', plinthRingGeo, matBrass);
        plinthRing.position.set(0, L.plinthH * 0.56, 0);
        const plinthPad = makeMesh('lute_plinth_velvet_pad', new THREE.CylinderGeometry(L.rPlinth * 0.76, L.rPlinth * 0.76, 0.008 * S, 18), matVelvet);
        plinthPad.position.set(0, L.plinthH + 0.003 * S, 0);
        standGroup.add(plinthMesh, plinthRing, plinthPad);
    }

    // 8. Sockets & Analytical Colliders
    addSocket('grip', luteGroup, [0, L.bodyH + L.neckL * 0.45, -L.neckBaseD * 0.3], [0, 0, 0], { provides: 'tool' });
    addSocket('custom_soundhole_fx', luteGroup, [0, L.rosetteY, frontZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(luteGroup, { name: 'col_lute_instrument', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_lute_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}