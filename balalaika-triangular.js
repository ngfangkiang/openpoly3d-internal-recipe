// Asset: balalaika_triangular | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Triangular Russian folk prima balalaika with 6-stave vaulted bowl back, 3 strings, folk rosette, and optional A-frame stage stand.

export const meta = {
    id: 'balalaika_triangular',
    name: 'Triangular Folk Balalaika',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'folk_acoustic'],
    sceneTags: ['balalaika', 'instrument', 'music', 'stage', 'folk', 'strings', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'khokhloma_maple', options: ['khokhloma_maple', 'imperial_walnut', 'frost_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasFolkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Khokhloma Stage Prima', values: { colorway: 'khokhloma_maple', accentColor: '', bodyScale: 1.0, hasStageStand: true, hasFolkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Solo', values: { colorway: 'frost_birch', accentColor: '', bodyScale: 0.85, hasStageStand: false, hasFolkTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Walnut Alto', values: { colorway: 'imperial_walnut', accentColor: '', bodyScale: 1.20, hasStageStand: true, hasFolkTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Spotlight Night', values: { colorway: 'khokhloma_maple', accentColor: '#FF9E2C', bodyScale: 1.05, hasStageStand: true, hasFolkTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Upright Folk', values: { colorway: 'imperial_walnut', accentColor: '#00E5FF', bodyScale: 1.10, hasStageStand: false, hasFolkTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['folk_accordion_bayan', 'acoustic_stage_amplifier', 'wooden_music_stand', 'vintage_stage_microphone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khokhloma_maple', 'imperial_walnut', 'frost_birch'], 'khokhloma_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyScale = clamp(options.bodyScale, 0.85, 1.20, 1.0);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasFolkTassel = options.hasFolkTassel !== undefined ? Boolean(options.hasFolkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyScale, hasStageStand, hasFolkTassel, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        khokhloma_maple: {
            spruce: '#E4BA7B', bowl: '#8B4A24', rib: '#3E2113', ebony: '#2B2320',
            brass: '#D8A648', steel: '#CCD6E0', pearl: '#FBF3E4', tassel: '#C93B4B',
            standWood: '#4B3121', standPad: '#2A2524', glow: '#FF9E2C', motifBg: '#9B2226'
        },
        imperial_walnut: {
            spruce: '#D1A062', bowl: '#5B341E', rib: '#D6A65C', ebony: '#1E1A1A',
            brass: '#E0B254', steel: '#C8D2DC', pearl: '#FFF6E5', tassel: '#2F6FD6',
            standWood: '#352218', standPad: '#232022', glow: '#FFB84D', motifBg: '#2A4068'
        },
        frost_birch: {
            spruce: '#EEDAB5', bowl: '#B48453', rib: '#5C3A24', ebony: '#332C2A',
            brass: '#C4CDD6', steel: '#D4DEE8', pearl: '#FFFFFF', tassel: '#3B8C5A',
            standWood: '#524942', standPad: '#2E333B', glow: '#00E5FF', motifBg: '#275948'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.khokhloma_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = 0.44 * bodyScale * S;
    const bodyH = 0.39 * bodyScale * S;
    const bodyD = 0.145 * bodyScale * S;
    const topThick = 0.016 * S;
    const frontZ = topThick * 0.5 + 0.004 * S;
    const neckLen = 0.37 * S;
    const heelW = 0.064 * S;
    const nutW = 0.036 * S;
    const headLen = 0.145 * S;
    const headTilt = -0.20;
    const standLiftY = hasStageStand ? 0.14 * S : 0.018 * S;
    const standTiltX = hasStageStand ? -0.15 : 0.0;

    const L = strictLayout({
        S, bodyW, bodyH, bodyD, topThick, frontZ, neckLen, heelW, nutW,
        headLen, headTilt, standLiftY, standTiltX,
        rHole: 0.030 * bodyScale * S,
        holeY: bodyH * 0.56,
        bridgeY: bodyH * 0.25,
        bridgeW: 0.072 * S,
        bridgeH: 0.016 * S,
        rString: 0.0022 * S,
        rPin: 0.0065 * S,
        rPost: 0.0055 * S,
        rDot: 0.0038 * S,
        fretCount: 10,
        standW: bodyW * 0.72,
        standH: 0.42 * S,
        standD: 0.32 * S,
        rFoot: 0.014 * S
    });

    const matSpruce = makeMat('mat_bala_spruce', 'wood_natural', { color: pal.spruce, roughness: 0.64, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matBowl = makeMat('mat_bala_bowl', 'wood_natural', { color: pal.bowl, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matRib = makeMat('mat_bala_rib', 'wood_natural', { color: pal.rib, roughness: 0.68, metalness: 0.03 });
    const matEbony = makeMat('mat_bala_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.50, metalness: 0.04 });
    const matBrass = makeMat('mat_bala_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bala_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matPearl = makeMat('mat_bala_pearl', 'primary_surface', { color: pal.pearl, roughness: 0.16, metalness: 0.12 });
    const matTassel = makeMat('mat_bala_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.standWood, roughness: 0.74, metalness: 0.02 });
    const matStandPad = makeMat('mat_stand_pad', 'secondary_trim', { color: pal.standPad, roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRosette = makeCanvasDecal('mat_bala_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.motifBg;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx.stroke();
        const petals = 16;
        for (let i = 0; i < petals; i++) {
            const a = (i / petals) * Math.PI * 2;
            const px = cx + Math.cos(a) * w * 0.34;
            const py = cy + Math.sin(a) * w * 0.34;
            ctx.fillStyle = i % 2 === 0 ? pal.pearl : pal.brass;
            ctx.beginPath(); ctx.arc(px, py, w * 0.032, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = pal.ebony;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.26, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#141010';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.24, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    const matPlaque = makeCanvasDecal('mat_stage_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.pearl;
        ctx.font = 'bold 44px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIMA BALALAIKA', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FOLK ACOUSTIC · 3-STRING', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 160, transparent: false, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khokhloma_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bala_spruce) matByName.mat_bala_spruce.color.set(p.spruce);
        if (matByName.mat_bala_bowl) matByName.mat_bala_bowl.color.set(p.bowl);
        if (matByName.mat_bala_rib) matByName.mat_bala_rib.color.set(p.rib);
        if (matByName.mat_bala_ebony) matByName.mat_bala_ebony.color.set(p.ebony);
        if (matByName.mat_bala_brass) matByName.mat_bala_brass.color.set(p.brass);
        if (matByName.mat_bala_tassel) matByName.mat_bala_tassel.color.set(p.tassel);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    const instrumentGroup = markNamedPart(makeGroup('balalaika_instrument'));
    instrumentGroup.position.set(0, L.standLiftY, hasStageStand ? 0.02 * S : 0);
    instrumentGroup.rotation.x = L.standTiltX;
    animGroup.add(instrumentGroup);

    const triPts = [
        [-L.bodyW * 0.47, 0.014 * S],
        [0, 0],
        [L.bodyW * 0.47, 0.014 * S],
        [L.bodyW * 0.255, L.bodyH * 0.52],
        [L.heelW * 0.50, L.bodyH],
        [-L.heelW * 0.50, L.bodyH],
        [-L.bodyW * 0.255, L.bodyH * 0.52]
    ];
    const soundboardGeo = makeBeveledExtrude(triPts, L.topThick, 0.004 * S, {
        cornerRadius: 0.020 * S, cornerSegments: 4, bevelSegments: 2
    });
    const soundboard = markNamedPart(makeMesh('balalaika_soundboard', soundboardGeo, matSpruce));
    instrumentGroup.add(soundboard);

    const trimPts = triPts.map(([x, y]) => [x * 1.03, y === 0 ? -0.005 * S : y * 1.012]);
    const bindingGeo = makeBeveledExtrude(trimPts, L.topThick * 0.68, 0.003 * S, {
        cornerRadius: 0.022 * S, cornerSegments: 4, bevelSegments: 2
    });
    const binding = makeMesh('balalaika_binding_rim', bindingGeo, matRib);
    binding.position.set(0, -0.002 * S, -L.topThick * 0.36);
    instrumentGroup.add(binding);

    const evalTriHalfW = (t) => {
        const wBot = L.bodyW * 0.47;
        const wTop = L.heelW * 0.48;
        const belly = Math.sin(t * Math.PI) * 0.016 * L.bodyW;
        return wBot * (1 - t) + wTop * t + belly;
    };
    const evalBowlDepth = (t) => {
        const dome = Math.sin(Math.pow(t, 0.72) * Math.PI);
        return Math.max(0.028 * S, L.bodyD * (0.34 + 0.66 * dome));
    };

    const bowlTs = [0.02, 0.12, 0.28, 0.48, 0.68, 0.86, 0.99];
    const bowlPath = bowlTs.map((t) => [0, t * L.bodyH, -L.topThick * 0.18]);
    const bowlStations = bowlTs.map((t) => {
        const hw = evalTriHalfW(t) * 0.97;
        const dp = evalBowlDepth(t);
        const prof = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (k / 6) * Math.PI;
            prof.push([Math.cos(ang) * hw, Math.sin(ang) * dp]);
        }
        return { t, profile: prof, scaleX: 1, scaleY: 1 };
    });
    const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
    });
    const bowlMesh = markNamedPart(makeMesh('balalaika_stave_bowl', bowlGeo, matBowl));
    instrumentGroup.add(bowlMesh);

    for (let k = 1; k <= 5; k++) {
        const ang = (k / 6) * Math.PI;
        const ribPts = bowlTs.map((t) => {
            const hw = evalTriHalfW(t) * 0.975;
            const dp = evalBowlDepth(t) + 0.0025 * S;
            return [Math.cos(ang) * hw, t * L.bodyH, -L.topThick * 0.18 - Math.sin(ang) * dp];
        });
        const ribGeo = makeTaperedTube(ribPts, [0.0042 * S, 0.0048 * S, 0.0032 * S], 10, 6, { profile: 'd_trim' });
        const ribMesh = makeMesh(`balalaika_stave_rib_${k}`, ribGeo, matRib);
        instrumentGroup.add(ribMesh);
    }

    const heelCap = makeMesh('balalaika_neck_heel', bakeConvexEdgeHighlight(makeRoundedBox(L.heelW * 0.96, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.4)), matRib);
    heelCap.position.set(0, L.bodyH - 0.010 * S, -0.024 * S);
    instrumentGroup.add(heelCap);

    const claspPlate = makeMesh('balalaika_tail_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    claspPlate.position.set(0, 0.006 * S, -0.004 * S);
    instrumentGroup.add(claspPlate);

    const guardPts = [
        [-L.bodyW * 0.145, L.bodyH * 0.45],
        [L.bodyW * 0.145, L.bodyH * 0.45],
        [L.heelW * 0.56, L.bodyH * 0.86],
        [-L.heelW * 0.56, L.bodyH * 0.86]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, 0.0045 * S, 0.0015 * S, { cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 1 });
    const pickguard = markNamedPart(makeMesh('balalaika_pickguard', guardGeo, matEbony));
    pickguard.position.set(0, 0, L.frontZ + 0.0018 * S);
    instrumentGroup.add(pickguard);

    const rosetteDiskGeo = makeLatheProfile([
        [0, 0], [L.rHole * 1.48, 0], [L.rHole * 1.48, 0.005 * S], [L.rHole * 1.38, 0.0065 * S], [0, 0.0065 * S]
    ], 18);
    const rosetteDisk = markNamedPart(makeMesh('balalaika_rosette_bezel', rosetteDiskGeo, matRib));
    rosetteDisk.rotation.x = Math.PI * 0.5;
    rosetteDisk.position.set(0, L.holeY, L.frontZ + 0.0015 * S);
    instrumentGroup.add(rosetteDisk);

    mountSurfaceDecal('balalaika_rosette_decal', rosetteDisk, matRosette, [L.rHole * 2.68, L.rHole * 2.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: rosetteDisk
    });

    const bridgeBase = markNamedPart(makeMesh('balalaika_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.014 * S, L.bridgeH, 0.003 * S, 2, 2.5)), matEbony));
    bridgeBase.position.set(0, L.bridgeY, L.frontZ + L.bridgeH * 0.5 - 0.002 * S);
    const bridgeSaddle = makeMesh('balalaika_bridge_saddle', makeRoundedBox(L.bridgeW * 0.86, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4), matPearl);
    bridgeSaddle.position.set(0, L.bridgeY, L.frontZ + L.bridgeH + 0.0005 * S);
    instrumentGroup.add(bridgeBase, bridgeSaddle);

    const pinGeo = makeLatheProfile([[0, 0], [L.rPin * 0.65, 0], [L.rPin * 0.65, 0.010 * S], [L.rPin, 0.014 * S], [L.rPin * 0.82, 0.019 * S], [0, 0.020 * S]], 10);
    for (let i = -1; i <= 1; i++) {
        const pin = makeMesh(`balalaika_tail_pin_${i + 2}`, pinGeo, matBrass);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(i * 0.024 * S, 0.016 * S, L.frontZ - 0.003 * S);
        instrumentGroup.add(pin);
    }
    pinGeo.dispose();

    const neckPath = [
        [0, L.bodyH - 0.018 * S, L.frontZ - 0.006 * S],
        [0, L.bodyH + L.neckLen * 0.5, L.frontZ - 0.006 * S],
        [0, L.bodyH + L.neckLen + 0.004 * S, L.frontZ - 0.006 * S]
    ];
    const makeDProfile = (hw, dp) => {
        const pts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI;
            pts.push([Math.cos(a) * hw, Math.sin(a) * dp]);
        }
        return pts;
    };
    const neckGeo = makeLoftSurface(neckPath, [
        { t: 0, profile: makeDProfile(L.heelW * 0.44, 0.024 * S) },
        { t: 0.5, profile: makeDProfile((L.heelW * 0.44 + L.nutW * 0.50) * 0.5, 0.020 * S) },
        { t: 1, profile: makeDProfile(L.nutW * 0.50, 0.017 * S) }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] });
    const neckMesh = markNamedPart(makeMesh('balalaika_neck', neckGeo, matBowl));
    instrumentGroup.add(neckMesh);

    const fbStartY = L.bodyH - 0.055 * S;
    const fbEndY = L.bodyH + L.neckLen;
    const fbPts = [
        [-L.heelW * 0.45, fbStartY],
        [L.heelW * 0.45, fbStartY],
        [L.nutW * 0.50, fbEndY],
        [-L.nutW * 0.50, fbEndY]
    ];
    const fbGeo = makeBeveledExtrude(fbPts, 0.007 * S, 0.0015 * S, { cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 1 });
    const fretboard = markNamedPart(makeMesh('balalaika_fretboard', fbGeo, matEbony));
    fretboard.position.set(0, 0, L.frontZ + 0.0045 * S);
    instrumentGroup.add(fretboard);

    const nutMesh = makeMesh('balalaika_nut', makeRoundedBox(L.nutW * 1.02, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), matPearl);
    nutMesh.position.set(0, fbEndY - 0.002 * S, L.frontZ + 0.009 * S);
    instrumentGroup.add(nutMesh);

    const inlaySet = new Set([2, 4, 6, 8]);
    const dotGeo = makeLatheProfile([[0, 0], [L.rDot, 0], [L.rDot, 0.0025 * S], [0, 0.0025 * S]], 8);
    for (let f = 1; f <= L.fretCount; f++) {
        const frac = f / (L.fretCount + 1);
        const fy = fbEndY - (fbEndY - fbStartY) * (1 - Math.pow(0.84, f * 1.15));
        const tW = clamp((fy - fbStartY) / (fbEndY - fbStartY), 0, 1, frac);
        const fw = (L.heelW * 0.44 * (1 - tW) + L.nutW * 0.49 * tW) * 2;
        const fret = makeMesh(`balalaika_fret_${f}`, makeRoundedBox(fw, 0.0028 * S, 0.0032 * S, 0.0008 * S, 1, 2.2), matBrass, false);
        fret.position.set(0, fy, L.frontZ + 0.0095 * S);
        instrumentGroup.add(fret);
        if (inlaySet.has(f)) {
            const prevY = fbEndY - (fbEndY - fbStartY) * (1 - Math.pow(0.84, (f - 1) * 1.15));
            const dot = makeMesh(`balalaika_inlay_${f}`, dotGeo, matPearl, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(0, (fy + prevY) * 0.5, L.frontZ + 0.0086 * S);
            instrumentGroup.add(dot);
        }
    }
    dotGeo.dispose();

    const headOriginY = fbEndY - 0.004 * S;
    const headOriginZ = L.frontZ - 0.006 * S;
    const headGroup = markNamedPart(makeGroup('balalaika_headstock_group'));
    headGroup.position.set(0, headOriginY, headOriginZ);
    headGroup.rotation.x = L.headTilt;
    instrumentGroup.add(headGroup);

    const headPts = [
        [-L.nutW * 0.52, 0],
        [L.nutW * 0.52, 0],
        [L.nutW * 0.88, L.headLen * 0.74],
        [L.nutW * 0.52, L.headLen],
        [-L.nutW * 0.52, L.headLen],
        [-L.nutW * 0.88, L.headLen * 0.74]
    ];
    const headGeo = makeBeveledExtrude(headPts, 0.016 * S, 0.0035 * S, { cornerRadius: 0.007 * S, cornerSegments: 3, bevelSegments: 2 });
    const headstock = markNamedPart(makeMesh('balalaika_headstock', headGeo, matBowl));
    headGroup.add(headstock);

    const headCrest = makeMesh('balalaika_head_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.nutW * 0.62, 0.022 * S, 0.004 * S, 0.002 * S, 1, 2.5)), matBrass);
    headCrest.position.set(0, L.headLen * 0.84, 0.0115 * S);
    headGroup.add(headCrest);

    const postGeo = makeLatheProfile([[0, 0], [L.rPost * 1.35, 0], [L.rPost * 1.35, 0.004 * S], [L.rPost, 0.005 * S], [L.rPost, 0.024 * S], [L.rPost * 1.2, 0.027 * S], [0, 0.027 * S]], 10);
    const tunerSpecs = [
        { side: 1, y: L.headLen * 0.34, xPost: L.nutW * 0.38 },
        { side: 1, y: L.headLen * 0.66, xPost: L.nutW * 0.38 },
        { side: -1, y: L.headLen * 0.50, xPost: -L.nutW * 0.38 }
    ];
    const postWorldTargets = [];
    for (const [idx, ts] of tunerSpecs.entries()) {
        const post = makeMesh(`balalaika_tuner_post_${idx + 1}`, postGeo, matSteel);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(ts.xPost, ts.y, 0.004 * S);
        const gearBox = makeMesh(`balalaika_tuner_gear_${idx + 1}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
        gearBox.position.set(ts.side * L.nutW * 0.62, ts.y, -0.011 * S);
        const pegStem = makeMesh(`balalaika_tuner_stem_${idx + 1}`, makeRoundedBox(0.024 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2), matBrass);
        pegStem.position.set(ts.side * (L.nutW * 0.72 + 0.012 * S), ts.y, -0.006 * S);
        const pegBtn = makeMesh(`balalaika_tuner_btn_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.008 * S, 0.004 * S, 2, 2.4)), matPearl);
        pegBtn.position.set(ts.side * (L.nutW * 0.72 + 0.028 * S), ts.y, -0.006 * S);
        headGroup.add(post, gearBox, pegStem, pegBtn);

        const localY = ts.y;
        const localZ = 0.024 * S;
        const cosT = Math.cos(L.headTilt), sinT = Math.sin(L.headTilt);
        const iy = headOriginY + localY * cosT - localZ * sinT;
        const iz = headOriginZ + localY * sinT + localZ * cosT;
        postWorldTargets.push([ts.xPost, iy, iz]);
    }
    postGeo.dispose();

    const orderedPosts = [postWorldTargets[2], postWorldTargets[1], postWorldTargets[0]];
    for (let i = 0; i < 3; i++) {
        const sIdx = i - 1;
        const pTail = [sIdx * 0.024 * S, 0.016 * S, L.frontZ + 0.013 * S];
        const pBridge = [sIdx * 0.016 * S, L.bridgeY, L.frontZ + L.bridgeH + 0.0035 * S];
        const pNut = [sIdx * 0.009 * S, fbEndY - 0.002 * S, L.frontZ + 0.0135 * S];
        const pPost = orderedPosts[i];
        makeStrutBetween(`balalaika_string_low_${i + 1}`, pTail, pBridge, L.rString, matSteel, { parent: instrumentGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_mid_${i + 1}`, pBridge, pNut, L.rString, matSteel, { parent: instrumentGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`balalaika_string_top_${i + 1}`, pNut, pPost, L.rString * 0.9, matSteel, { parent: instrumentGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
    }

    if (hasFolkTassel) {
        const cordPts = [
            [-L.nutW * 0.45, L.headLen * 0.94, 0],
            [-L.nutW * 0.92, L.headLen * 0.84, 0.008 * S],
            [-L.nutW * 1.18, L.headLen * 0.48, 0.014 * S],
            [-L.nutW * 1.12, L.headLen * 0.14, 0.016 * S]
        ];
        const cordMesh = makeMesh('balalaika_tassel_cord', makeTaperedTube(cordPts, 0.0038 * S, 10, 6), matTassel);
        const knotGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.004 * S], [0.011 * S, 0.012 * S], [0, 0.016 * S]], 10);
        const knot = makeMesh('balalaika_tassel_knot', knotGeo, matBrass);
        knot.position.set(-L.nutW * 1.12, L.headLen * 0.10, 0.016 * S);
        const bellGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.002 * S], [0.016 * S, 0.032 * S], [0.009 * S, 0.068 * S], [0, 0.072 * S]], 12);
        const bell = markNamedPart(makeMesh('balalaika_folk_tassel', bellGeo, matTassel));
        bell.position.set(-L.nutW * 1.12, L.headLen * 0.10 - 0.068 * S, 0.016 * S);
        headGroup.add(cordMesh, knot, bell);
        knotGeo.dispose(); bellGeo.dispose();
    }

    if (hasStageStand) {
        const standGroup = markNamedPart(makeGroup('balalaika_stage_stand'));
        animGroup.add(standGroup);

        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.05, 0.012 * S], [L.rFoot * 0.85, 0.022 * S], [0, 0.022 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * L.standW * 0.5;
            const fz = L.standD * 0.36;
            const topX = sgn * L.standW * 0.22;
            const topZ = -L.standD * 0.24;
            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matStandPad);
            foot.position.set(fx, 0, fz);
            standGroup.add(foot);
            makeStrutBetween(`stand_leg_${tag}`, [fx, 0.014 * S, fz], [topX, L.standH, topZ], 0.012 * S, matStandWood, { parent: standGroup, embed: 0.010 * S });

            const cradleY = L.standLiftY + 0.008 * S;
            const cradleZ = 0.048 * S;
            const yokeBackZ = -0.035 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [sgn * L.standW * 0.42, cradleY, yokeBackZ], [sgn * L.standW * 0.42, cradleY - 0.008 * S, cradleZ], 0.011 * S, matStandWood, { parent: standGroup, embed: 0.010 * S });
            const yokeTip = makeMesh(`stand_cradle_hook_${tag}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4), matStandPad);
            yokeTip.position.set(sgn * L.standW * 0.42, cradleY + 0.006 * S, cradleZ + 0.004 * S);
            const yokePad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.028 * S, 0.018 * S, 0.075 * S, 0.006 * S, 2, 2.4), matStandPad);
            yokePad.position.set(sgn * L.standW * 0.42, cradleY - 0.004 * S, 0.008 * S);
            standGroup.add(yokeTip, yokePad);
        }

        const rearFoot = makeMesh('stand_foot_rear', footGeo, matStandPad);
        rearFoot.position.set(0, 0, -L.standD * 0.62);
        standGroup.add(rearFoot);
        footGeo.dispose();

        makeStrutBetween('stand_rear_strut', [0, 0.014 * S, -L.standD * 0.62], [0, L.standH, -L.standD * 0.24], 0.012 * S, matStandWood, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween('stand_top_bar', [-L.standW * 0.24, L.standH, -L.standD * 0.24], [L.standW * 0.24, L.standH, -L.standD * 0.24], 0.013 * S, matBrass, { parent: standGroup, embed: 0.008 * S });
        makeStrutBetween('stand_cross_bar', [-L.standW * 0.44, L.standLiftY + 0.008 * S, -0.025 * S], [L.standW * 0.44, L.standLiftY + 0.008 * S, -0.025 * S], 0.011 * S, matStandWood, { parent: standGroup, embed: 0.012 * S });

        const basePlinth = markNamedPart(makeMesh('stand_plaque_base', bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.88, 0.026 * S, 0.082 * S, 0.008 * S, 2, 2.5)), matStandWood));
        basePlinth.position.set(0, 0.013 * S, L.standD * 0.36);
        const plaqueHost = makeMesh('stand_nameplate_housing', makeRoundedBox(0.145 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        plaqueHost.position.set(0, 0.030 * S, L.standD * 0.36 + 0.036 * S);
        plaqueHost.rotation.x = -0.35;
        const uplightBar = makeMesh('stand_stage_uplight', makeRoundedBox(0.11 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
        uplightBar.position.set(0, 0.028 * S, L.standD * 0.36 - 0.012 * S);
        standGroup.add(basePlinth, plaqueHost, uplightBar);

        mountSurfaceDecal('stand_nameplate_decal', plaqueHost, matPlaque, [0.132 * S, 0.038 * S], {
            face: '+z', surfaceOffset: 0.0025 * S, parent: plaqueHost
        });
        addAutoCollider(standGroup, { name: 'col_stage_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    } else {
        const bootGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.044 * S, 0.009 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const boot = makeMesh(`balalaika_corner_boot_${sgn > 0 ? 'l' : 'r'}`, bootGeo, matStandPad);
            boot.position.set(sgn * L.bodyW * 0.34, -0.006 * S, -0.014 * S);
            instrumentGroup.add(boot);
        }
        bootGeo.dispose();
        const rearKick = makeMesh('balalaika_rear_rest', makeRoundedBox(0.054 * S, 0.026 * S, 0.068 * S, 0.009 * S, 2, 2.4), matStandPad);
        rearKick.position.set(0, -0.005 * S, -L.bodyD * 0.56);
        const tunerLed = makeMesh('balalaika_rim_tuner_led', makeRoundedBox(0.016 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        tunerLed.position.set(L.heelW * 0.62, L.bodyH * 0.90, L.frontZ + 0.004 * S);
        instrumentGroup.add(rearKick, tunerLed);
    }

    addSocket('grip_neck', instrumentGroup, [0, L.bodyH + L.neckLen * 0.48, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('tabletop_center', animGroup, [0, hasStageStand ? 0.026 * S : 0.01 * S, L.standD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(instrumentGroup, { name: 'col_balalaika_body', type: 'box', parentNode: instrumentGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}