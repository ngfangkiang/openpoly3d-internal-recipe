// Asset: bent_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Pear-shaped vaulted stave lute with iconic bent-back pegbox, carved rosette, and bardic tassel.

export const meta = {
    id: 'bent_lute',
    name: 'Bent-Neck Bard Lute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'musical_instrument'],
    sceneTags: ['lute', 'instrument', 'bard', 'medieval', 'renaissance', 'music', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'royal_spruce', options: ['royal_spruce', 'ebony_gilded', 'fey_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        pegboxBendDeg: { type: 'number', group: 'proportion', default: 78, min: 55, max: 92, step: 5 },
        hasBardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Court Lute',
            values: { woodFinish: 'royal_spruce', accentColor: '', bowlWidth: 0.34, pegboxBendDeg: 78, hasBardTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Mandore',
            values: { woodFinish: 'fey_maple', accentColor: '', bowlWidth: 0.28, pegboxBendDeg: 60, hasBardTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Archlute',
            values: { woodFinish: 'royal_spruce', accentColor: '', bowlWidth: 0.42, pegboxBendDeg: 85, hasBardTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Bard Lute',
            values: { woodFinish: 'ebony_gilded', accentColor: '#00E5FF', bowlWidth: 0.36, pegboxBendDeg: 80, hasBardTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deep-Bend Oud Lute',
            values: { woodFinish: 'ebony_gilded', accentColor: '#FF9E2C', bowlWidth: 0.38, pegboxBendDeg: 90, hasBardTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bard_feather_hat', 'tavern_music_stand', 'golden_vinyl_ranger', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['royal_spruce', 'ebony_gilded', 'fey_maple'], 'royal_spruce');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlWidth = clamp(options.bowlWidth, 0.28, 0.42, 0.34);
    const pegboxBendDeg = clamp(options.pegboxBendDeg, 55, 92, 78);
    const hasBardTassel = options.hasBardTassel !== undefined ? Boolean(options.hasBardTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bowlWidth, pegboxBendDeg, hasBardTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        royal_spruce: {
            topWood: '#D7AE74', bowlLight: '#9C6B3F', bowlDark: '#633B1F',
            ebony: '#2C221E', brass: '#D4A24C', ivory: '#F5EBD6',
            tassel: '#C93B4B', glow: '#FF9E2C'
        },
        ebony_gilded: {
            topWood: '#B98C56', bowlLight: '#3C3236', bowlDark: '#231D22',
            ebony: '#1E1A20', brass: '#E2B45A', ivory: '#EFE8DA',
            tassel: '#2F6FD6', glow: '#00E5FF'
        },
        fey_maple: {
            topWood: '#E5C996', bowlLight: '#C28A52', bowlDark: '#7F4E2B',
            ebony: '#3A2B24', brass: '#C8B072', ivory: '#FFF6E5',
            tassel: '#3B8C5A', glow: '#7CFF9B'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.royal_spruce;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bendRad = (pegboxBendDeg * Math.PI) / 180;
    const bowlW = bowlWidth * S;
    const bowlLen = 0.47 * S;
    const neckBotY = -0.135 * S;
    const neckTopY = 0.205 * S;
    const bowlTopY = neckBotY + 0.028 * S;
    const bowlBotY = bowlTopY - bowlLen;
    const boardFrontZ = 0.024 * S;

    const L = strictLayout({
        S,
        bowlW,
        bowlHalfW: bowlW * 0.5,
        bowlLen,
        bowlDepth: bowlW * 0.48,
        bowlTopY,
        bowlBotY,
        rosetteY: bowlBotY + bowlLen * 0.56,
        rRosette: bowlW * 0.195,
        bridgeY: bowlBotY + bowlLen * 0.24,
        neckBotY,
        neckTopY,
        neckLen: neckTopY - neckBotY,
        neckWBot: 0.082 * S,
        neckWTop: 0.056 * S,
        neckDepth: 0.044 * S,
        boardFrontZ,
        pegboxLen: 0.215 * S,
        pegboxW: 0.054 * S,
        pegboxDepth: 0.036 * S,
        bendRad,
        rString: 0.0017 * S
    });

    const matTopWood = makeMat('mat_lute_top', 'wood_natural', { color: pal.topWood, roughness: 0.70, metalness: 0.02 });
    const matBowlLight = makeMat('mat_lute_bowl_light', 'wood_natural', { color: pal.bowlLight, roughness: 0.68, metalness: 0.03 });
    const matBowlDark = makeMat('mat_lute_bowl_dark', 'wood_natural', { color: pal.bowlDark, roughness: 0.64, metalness: 0.04 });
    const matEbony = makeMat('mat_lute_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.46, metalness: 0.06, microKind: 'wood' });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIvory = makeMat('mat_lute_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matTassel = makeMat('mat_lute_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.royal_spruce;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_top) matByName.mat_lute_top.color.set(p.topWood);
        if (matByName.mat_lute_bowl_light) matByName.mat_lute_bowl_light.color.set(p.bowlLight);
        if (matByName.mat_lute_bowl_dark) matByName.mat_lute_bowl_dark.color.set(p.bowlDark);
        if (matByName.mat_lute_ebony) matByName.mat_lute_ebony.color.set(p.ebony);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_ivory) matByName.mat_lute_ivory.color.set(p.ivory);
        if (matByName.mat_lute_tassel) matByName.mat_lute_tassel.color.set(p.tassel);
        if (matByName.mat_lute_gem) {
            matByName.mat_lute_gem.color.set(g);
            setDayEmissive(matByName.mat_lute_gem, g, 0.32);
            setNightEmissive(matByName.mat_lute_gem, g, 1.45);
        }
    });

    const evalPearHalfW = (u) => {
        const clamped = Math.max(0.001, Math.min(0.999, u));
        const baseArch = Math.pow(Math.sin(Math.PI * clamped), 0.72);
        const bellyBias = 1.0 + 0.32 * Math.sin(Math.PI * Math.pow(1.0 - clamped, 1.35)) - 0.34 * Math.pow(clamped, 1.65);
        return Math.max(0.014 * S, L.bowlHalfW * baseArch * bellyBias);
    };

    const evalPearDepth = (u) => {
        const clamped = Math.max(0.001, Math.min(0.999, u));
        const arch = Math.pow(Math.sin(Math.PI * clamped), 0.68);
        const fullness = 1.0 + 0.18 * Math.sin(Math.PI * (1.0 - clamped)) - 0.22 * Math.pow(clamped, 1.7);
        return Math.max(0.018 * S, L.bowlDepth * arch * fullness);
    };

    const makeDProfile = (segCount = 12) => {
        const pts = [];
        for (let i = 0; i <= segCount; i++) {
            const a = (i / segCount) * Math.PI;
            pts.push([Math.cos(a), -Math.sin(a)]);
        }
        return pts;
    };
    const dSection = makeDProfile(12);

    // 1. Pear-shaped vaulted bowl back (lofted along +Z then rotated -90 deg X so flat front aligns +Z, vaulted belly curves -Z)
    const bowlStations = [];
    const stationCount = 10;
    for (let i = 0; i <= stationCount; i++) {
        const t = i / stationCount;
        const rx = i === 0 ? 0.016 * S : (i === stationCount ? L.neckWBot * 0.50 : evalPearHalfW(t));
        const rz = i === 0 ? 0.016 * S : (i === stationCount ? L.neckDepth * 0.88 : evalPearDepth(t));
        bowlStations.push({ t, profile: dSection, scaleX: rx, scaleY: rz });
    }
    const bowlBackGeo = makeLoftSurface([[0, 0, 0], [0, 0, L.bowlLen]], bowlStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const bowlBack = markNamedPart(makeMesh('lute_bowl_back', bowlBackGeo, matBowlLight));
    bowlBack.rotation.x = -Math.PI * 0.5;
    bowlBack.position.set(0, L.bowlBotY, L.boardFrontZ - 0.014 * S);
    animGroup.add(bowlBack);
    bowlBackGeo.dispose();

    // 7 alternating rosewood stave ribs hugging the vaulted -Z pear back
    const ribAngles = [-1.22, -0.82, -0.41, 0, 0.41, 0.82, 1.22];
    for (const [idx, ang] of ribAngles.entries()) {
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 9; k++) {
            const u = 0.03 + (k / 9) * 0.94;
            const py = L.bowlBotY + u * L.bowlLen;
            const rx = evalPearHalfW(u) * 1.015;
            const rz = evalPearDepth(u) * 1.015;
            const px = Math.sin(ang) * rx;
            const pz = (L.boardFrontZ - 0.014 * S) - Math.cos(ang) * rz;
            ribPts.push([px, py, pz]);
            ribRadii.push((0.008 + 0.005 * Math.sin(Math.PI * u)) * S);
        }
        const ribMat = idx % 2 === 0 ? matBowlDark : matBrass;
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 12, 6, { profile: 'd_trim', aspect: 0.45 });
        animGroup.add(makeMesh(`lute_bowl_rib_${idx}`, ribGeo, ribMat));
        ribGeo.dispose();
    }

    // 2. Flat spruce pear soundboard (+Z face) + perimeter binding rim
    const pearContour2D = [];
    const rimPts3D = [];
    const halfSamples = 14;
    for (let i = 0; i <= halfSamples; i++) {
        const u = i / halfSamples;
        const y = L.bowlBotY + u * L.bowlLen;
        const x = i === 0 ? 0.014 * S : (i === halfSamples ? L.neckWBot * 0.52 : evalPearHalfW(u));
        pearContour2D.push([x, y]);
        rimPts3D.push([x, y, L.boardFrontZ - 0.008 * S]);
    }
    for (let i = halfSamples; i >= 0; i--) {
        const u = i / halfSamples;
        const y = L.bowlBotY + u * L.bowlLen;
        const x = i === 0 ? -0.014 * S : (i === halfSamples ? -L.neckWBot * 0.52 : -evalPearHalfW(u));
        pearContour2D.push([x, y]);
        rimPts3D.push([x, y, L.boardFrontZ - 0.008 * S]);
    }
    const soundboardGeo = makeBeveledExtrude(pearContour2D, 0.022 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    });
    const soundboard = markNamedPart(makeMesh('lute_soundboard', soundboardGeo, matTopWood));
    soundboard.position.set(0, 0, L.boardFrontZ - 0.011 * S);
    animGroup.add(soundboard);
    soundboardGeo.dispose();

    const bindingGeo = makeTaperedTube(rimPts3D, 0.0075 * S, 28, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('lute_binding_rim', bindingGeo, matBowlDark)));
    bindingGeo.dispose();

    // 3. Recessed soundhole, carved rosette decal, asymmetric pickguard, and core_pivot resonance crystal
    const rosetteRingGeo = makeLatheProfile([
        [L.rRosette * 0.86, 0], [L.rRosette * 1.12, 0],
        [L.rRosette * 1.12, 0.008 * S], [L.rRosette * 0.94, 0.010 * S],
        [L.rRosette * 0.86, 0.005 * S], [L.rRosette * 0.86, 0]
    ], 24);
    const rosetteRing = markNamedPart(makeMesh('lute_rosette_bezel', rosetteRingGeo, matBrass));
    rosetteRing.rotation.x = Math.PI * 0.5;
    rosetteRing.position.set(0, L.rosetteY, L.boardFrontZ - 0.001 * S);
    animGroup.add(rosetteRing);
    rosetteRingGeo.dispose();

    const rosetteMat = makeCanvasDecal('mat_lute_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#1E140E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.topWood;
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * rad * 0.24;
            const y1 = cy + Math.sin(a) * rad * 0.24;
            const x2 = cx + Math.cos(a) * rad * 0.88;
            const y2 = cy + Math.sin(a) * rad * 0.88;
            ctx2d.beginPath();
            ctx2d.moveTo(x1, y1);
            ctx2d.lineTo(x2, y2);
            ctx2d.stroke();
            const px = cx + Math.cos(a + Math.PI / 12) * rad * 0.58;
            const py = cy + Math.sin(a + Math.PI / 12) * rad * 0.58;
            ctx2d.beginPath();
            ctx2d.arc(px, py, rad * 0.16, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('lute_rosette_lattice', soundboard, rosetteMat, [L.rRosette * 1.84, L.rRosette * 1.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [0, L.rosetteY - (L.bowlBotY + L.bowlLen * 0.5)], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rosetteY, L.boardFrontZ + 0.011 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('lute_rosette_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const pickguardGeo = makeBeveledExtrude([
        [0.048 * S, -0.055 * S], [0.095 * S, -0.042 * S], [0.108 * S, 0.008 * S],
        [0.088 * S, 0.058 * S], [0.054 * S, 0.050 * S], [0.068 * S, 0.004 * S]
    ], 0.006 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const pickguard = makeMesh('lute_pickguard', pickguardGeo, matEbony);
    pickguard.position.set(0, L.rosetteY - 0.018 * S, L.boardFrontZ + 0.003 * S);
    animGroup.add(pickguard);
    pickguardGeo.dispose();

    // 4. Sculpted mustache bridge, ivory saddle, and tie pins
    const bridgeHalfW = L.bowlW * 0.28;
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bridgeHalfW, -0.010 * S], [-bridgeHalfW * 0.72, -0.016 * S], [bridgeHalfW * 0.72, -0.016 * S],
        [bridgeHalfW, -0.010 * S], [bridgeHalfW * 0.92, 0.014 * S], [bridgeHalfW * 0.65, 0.008 * S],
        [bridgeHalfW * 0.45, 0.016 * S], [-bridgeHalfW * 0.45, 0.016 * S], [-bridgeHalfW * 0.65, 0.008 * S],
        [-bridgeHalfW * 0.92, 0.014 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matEbony));
    bridgeMesh.position.set(0, L.bridgeY, L.boardFrontZ + 0.007 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(bridgeHalfW * 1.18, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.5);
    const saddle = makeMesh('lute_bridge_saddle', saddleGeo, matIvory);
    saddle.position.set(0, L.bridgeY + 0.006 * S, L.boardFrontZ + 0.016 * S);
    animGroup.add(saddle);
    saddleGeo.dispose();

    // 5. D-profile neck, sculpted heel, ebony fingerboard, brass frets, and ivory nut
    const neckStations = [
        { t: 0, profile: dSection, scaleX: L.neckWBot * 0.5, scaleY: L.neckDepth },
        { t: 0.5, profile: dSection, scaleX: (L.neckWBot + L.neckWTop) * 0.25, scaleY: L.neckDepth * 0.92 },
        { t: 1, profile: dSection, scaleX: L.neckWTop * 0.5, scaleY: L.neckDepth * 0.84 }
    ];
    const neckGeo = makeLoftSurface([[0, 0, 0], [0, 0, L.neckLen + 0.012 * S]], neckStations, {
        tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const neckMesh = markNamedPart(makeMesh('lute_neck', neckGeo, matBowlLight));
    neckMesh.rotation.x = -Math.PI * 0.5;
    neckMesh.position.set(0, L.neckBotY, L.boardFrontZ - 0.006 * S);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const heelGeo = makeRoundedBox(L.neckWBot * 0.92, 0.068 * S, L.neckDepth * 1.35, 0.014 * S, 2, 2.4, 0.82);
    const heelMesh = makeMesh('lute_neck_heel', heelGeo, matBowlDark);
    heelMesh.position.set(0, L.neckBotY + 0.008 * S, L.boardFrontZ - L.neckDepth * 0.72);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const fbLen = L.neckLen + 0.042 * S;
    const fbGeo = makeRoundedBox(L.neckWBot * 0.92, fbLen, 0.012 * S, 0.004 * S, 2, 2.5, L.neckWTop / L.neckWBot);
    const fingerboard = markNamedPart(makeMesh('lute_fingerboard', fbGeo, matEbony));
    fingerboard.position.set(0, L.neckBotY - 0.042 * S + fbLen * 0.5, L.boardFrontZ + 0.002 * S);
    animGroup.add(fingerboard);
    fbGeo.dispose();

    const inlayGeo = makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0));
    const fretCount = 8;
    for (let i = 0; i < fretCount; i++) {
        const u = 0.08 + (i / (fretCount - 1)) * 0.84;
        const fy = L.neckBotY + u * L.neckLen;
        const fw = (L.neckWBot * (1.0 - u) + L.neckWTop * u) * 0.90;
        const fretGeo = makeRoundedBox(fw, 0.0045 * S, 0.0055 * S, 0.0018 * S, 1, 2.5);
        const fret = makeMesh(`lute_fret_${i}`, fretGeo, matBrass);
        fret.position.set(0, fy, L.boardFrontZ + 0.008 * S);
        animGroup.add(fret);
        fretGeo.dispose();

        if (i === 2 || i === 4 || i === 6) {
            const inlay = makeMesh(`lute_fret_inlay_${i}`, inlayGeo, matGem, false);
            inlay.position.set(0, fy - 0.018 * S, L.boardFrontZ + 0.009 * S);
            inlay.scale.set(1.0, 1.35, 0.35);
            animGroup.add(inlay);
        }
    }
    inlayGeo.dispose();

    const nutGeo = makeRoundedBox(L.neckWTop * 0.96, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    const nutMesh = markNamedPart(makeMesh('lute_nut', nutGeo, matIvory));
    nutMesh.position.set(0, L.neckTopY, L.boardFrontZ + 0.008 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    // 6. Iconic bent-back pegbox (-Z bend around X) with open cheeks, scroll finial, and 8 turned tuning pegs
    const bendAnchorY = L.neckTopY;
    const bendAnchorZ = L.boardFrontZ - 0.012 * S;
    const pegboxGroup = markNamedPart(makeGroup('lute_bent_pegbox'));
    pegboxGroup.position.set(0, bendAnchorY, bendAnchorZ);
    pegboxGroup.rotation.x = -L.bendRad;
    animGroup.add(pegboxGroup);

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegboxW * 1.10, 0.036 * S, L.pegboxDepth * 1.18, 0.010 * S, 2, 2.4));
    const knuckle = makeMesh('lute_bend_knuckle', knuckleGeo, matBrass);
    knuckle.position.set(0, 0.002 * S, 0);
    pegboxGroup.add(knuckle);
    knuckleGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.pegboxLen, L.pegboxDepth, 0.004 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lute_pegbox_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBowlDark);
        cheek.position.set(sx * (L.pegboxW * 0.42), L.pegboxLen * 0.5, 0);
        pegboxGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pegboxBackGeo = makeRoundedBox(L.pegboxW * 0.86, L.pegboxLen, 0.010 * S, 0.003 * S, 1, 2.5, 0.82);
    const pegboxBack = makeMesh('lute_pegbox_back', pegboxBackGeo, matBowlLight);
    pegboxBack.position.set(0, L.pegboxLen * 0.5, -L.pegboxDepth * 0.36);
    pegboxGroup.add(pegboxBack);
    pegboxBackGeo.dispose();

    const finialCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegboxW * 0.88, 0.028 * S, L.pegboxDepth * 1.05, 0.009 * S, 2, 2.4));
    const finialCap = markNamedPart(makeMesh('lute_pegbox_finial', finialCapGeo, matBrass));
    finialCap.position.set(0, L.pegboxLen + 0.008 * S, 0);
    pegboxGroup.add(finialCap);
    finialCapGeo.dispose();

    const pegShaftGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0048 * S, 0.048 * S], [0.0075 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const pegHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.007 * S, 0], [-0.013 * S, 0.012 * S], [-0.011 * S, 0.026 * S],
        [0, 0.032 * S], [0.011 * S, 0.026 * S], [0.013 * S, 0.012 * S], [0.007 * S, 0]
    ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);

    for (let i = 0; i < 4; i++) {
        const py = (0.042 + i * 0.042) * S;
        for (const sx of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${i}`;
            const yStagger = sx > 0 ? py : py + 0.014 * S;
            const shaft = makeMesh(`lute_peg_shaft_${tag}`, pegShaftGeo, matEbony);
            shaft.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            shaft.position.set(sx * (L.pegboxW * 0.20), yStagger, 0);
            pegboxGroup.add(shaft);

            const head = makeMesh(`lute_peg_head_${tag}`, pegHeadGeo, i % 2 === 0 ? matIvory : matBrass);
            head.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            head.position.set(sx * (L.pegboxW * 0.20 + 0.050 * S), yStagger, 0);
            pegboxGroup.add(head);
        }
    }
    pegShaftGeo.dispose();
    pegHeadGeo.dispose();

    // 7. Six taut brass strings from bridge over ivory nut into the bent pegbox
    const stringCount = 6;
    const pinGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
    for (let i = 0; i < stringCount; i++) {
        const f = i / (stringCount - 1) - 0.5;
        const xBridge = f * (bridgeHalfW * 0.96);
        const xNut = f * (L.neckWTop * 0.66);
        const pBridge = [xBridge, L.bridgeY + 0.006 * S, L.boardFrontZ + 0.017 * S];
        const pNut = [xNut, L.neckTopY, L.boardFrontZ + 0.015 * S];
        makeStrutBetween(`lute_string_main_${i}`, pBridge, pNut, L.rString, matBrass, {
            parent: animGroup, embed: 0.002 * S, radialSeg: 6, shadow: false
        });

        const tiePin = makeMesh(`lute_tie_pin_${i}`, pinGeo, matBrass, false);
        tiePin.position.set(xBridge, L.bridgeY - 0.004 * S, L.boardFrontZ + 0.016 * S);
        animGroup.add(tiePin);

        const pegLocalY = (0.048 + (i % 4) * 0.040) * S;
        const pPeg = [
            xNut * 0.65,
            bendAnchorY + pegLocalY * Math.cos(L.bendRad),
            bendAnchorZ - pegLocalY * Math.sin(L.bendRad)
        ];
        makeStrutBetween(`lute_string_peg_${i}`, pNut, pPeg, L.rString, matBrass, {
            parent: animGroup, embed: 0.002 * S, radialSeg: 6, shadow: false
        });
    }
    pinGeo.dispose();

    // 8. End-clasp, brass strap button, and optional skinned bardic tassel
    const endClaspGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.032 * S, 0.026 * S], [0, 0.032 * S]
    ], 12);
    const endClasp = markNamedPart(makeMesh('lute_end_clasp', endClaspGeo, matBrass));
    endClasp.position.set(0, L.bowlBotY - 0.008 * S, L.boardFrontZ - 0.024 * S);
    animGroup.add(endClasp);
    endClaspGeo.dispose();

    const strapBtnGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.010 * S, 0.010 * S], [0.015 * S, 0.018 * S], [0, 0.022 * S]
    ], 10);
    const strapBtn = makeMesh('lute_strap_button', strapBtnGeo, matIvory);
    strapBtn.rotation.x = Math.PI;
    strapBtn.position.set(0, L.bowlBotY - 0.004 * S, L.boardFrontZ - 0.024 * S);
    animGroup.add(strapBtn);
    strapBtnGeo.dispose();

    if (hasBardTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const ring = makeMesh('lute_tassel_ring', ringGeo, matBrass);
        ring.position.set(0, L.bowlBotY - 0.028 * S, L.boardFrontZ - 0.024 * S);
        animGroup.add(ring);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bowlBotY - 0.036 * S, L.boardFrontZ - 0.024 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const bellGeo = makeLatheProfile([
            [0, 0], [0.014 * S, -0.020 * S], [0.008 * S, 0.004 * S], [0, 0.006 * S]
        ], 10);
        tasselPivot.add(makeMesh('lute_tassel_bell', bellGeo, matBrass));
        bellGeo.dispose();

        const tassel = makeSkinnedTube('lute_bard_tassel', [
            [0, -0.012 * S, 0],
            [0.006 * S, -0.075 * S, -0.008 * S],
            [0.012 * S, -0.145 * S, -0.014 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    const tipFxY = bendAnchorY + L.pegboxLen * Math.cos(L.bendRad);
    const tipFxZ = bendAnchorZ - L.pegboxLen * Math.sin(L.bendRad);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.rosetteY - 0.05 * S, L.boardFrontZ + 0.025 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipFxY, tipFxZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bent_lute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}