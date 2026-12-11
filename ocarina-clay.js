// Asset: ocarina_clay | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Handcrafted transverse sweet-potato clay ocarina with sculpted finger holes, kiln glaze band,
// optional carved oak display cradle, and braided lanyard tassel.

export const meta = {
    id: 'ocarina_clay',
    name: 'Clay Ocarina',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'handheld_relic'],
    sceneTags: ['ocarina', 'clay', 'terracotta', 'instrument', 'music', 'relic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        clayFinish: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'cobalt_glaze', 'jade_celadon', 'obsidian_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kiln Terracotta Ocarina',
            values: { clayFinish: 'terracotta', accentColor: '', bodyPlumpness: 1.0, hasDisplayStand: true, hasLanyard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Pocket Ocarina',
            values: { clayFinish: 'terracotta', accentColor: '', bodyPlumpness: 0.85, hasDisplayStand: false, hasLanyard: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal Cobalt Concert Ocarina',
            values: { clayFinish: 'cobalt_glaze', accentColor: '#D4A24C', bodyPlumpness: 1.20, hasDisplayStand: true, hasLanyard: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Obsidian Relic',
            values: { clayFinish: 'obsidian_ash', accentColor: '#00E5FF', bodyPlumpness: 1.05, hasDisplayStand: true, hasLanyard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jade Celadon Field Ocarina',
            values: { clayFinish: 'jade_celadon', accentColor: '#FF9E2C', bodyPlumpness: 0.92, hasDisplayStand: false, hasLanyard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wooden_pan_flute', 'terracotta_relic_urn', 'golden_elixir_flask', 'adventurer_leather_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal, makeBonePivot,
        makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, makeSkinnedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const clayFinish = pick(options.clayFinish, ['terracotta', 'cobalt_glaze', 'jade_celadon', 'obsidian_ash'], 'terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.82, 1.22, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ clayFinish, accentColor, bodyPlumpness, hasDisplayStand, hasLanyard, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        terracotta: { clay: '#B85D3B', glaze: '#2F6F7E', brass: '#D4A24C', wood: '#7C502E', felt: '#8C2D38', cord: '#4E3828', glow: '#FF9E2C' },
        cobalt_glaze: { clay: '#2A4E8C', glaze: '#E6C267', brass: '#E2B857', wood: '#5E3B22', felt: '#1E2C4A', cord: '#C93B4B', glow: '#4FC3F7' },
        jade_celadon: { clay: '#5F9E84', glaze: '#E6DFC5', brass: '#CFA052', wood: '#8A603B', felt: '#2E5445', cord: '#6B482E', glow: '#76FF9B' },
        obsidian_ash: { clay: '#363A42', glaze: '#6E7A8A', brass: '#C49A48', wood: '#46372C', felt: '#2B2438', cord: '#2F3D4C', glow: '#00E5FF' }
    };
    const pal = PALETTES[clayFinish] || PALETTES.terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standBaseH = hasDisplayStand ? 0.036 * S : 0;
    const standLift = hasDisplayStand ? 0.072 * S : 0;
    const rBodyY = 0.074 * S * bodyPlumpness;
    const rBodyZ = 0.088 * S * bodyPlumpness;
    const L = strictLayout({
        S,
        bodyHalfLen: 0.215 * S,
        rBodyY,
        rBodyZ,
        standBaseH,
        standLift,
        bodyCenterY: standBaseH + standLift + rBodyY,
        mouthLen: 0.115 * S,
        mouthW: 0.044 * S,
        mouthH: 0.030 * S,
        standW: 0.30 * S,
        standD: 0.155 * S,
        rMedallion: 0.036 * S,
        rGem: 0.011 * S
    });

    const clayRough = clayFinish === 'cobalt_glaze' || clayFinish === 'jade_celadon' ? 0.56 : 0.78;
    const matClay = makeMat('mat_ocarina_clay', 'primary_surface', {
        color: pal.clay, roughness: clayRough, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGlaze = makeMat('mat_ocarina_glaze', 'secondary_trim', {
        color: pal.glaze, roughness: 0.20, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matBore = makeMat('mat_ocarina_bore', 'stone_mineral', {
        color: '#1C1412', roughness: 0.92, metalness: 0.0, aoAxis: 'uniform'
    });
    const matBrass = makeMat('mat_ocarina_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_lanyard_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_resonance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ocarina_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B201A';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E6C267';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#FFF3D6';
        ctx.lineWidth = w * 0.026;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.30, cy + Math.sin(a) * r * 0.30);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2); ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2B1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B857';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7E3B5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLAY OCARINA', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 128, transparent: false, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.clayFinish] || PALETTES.terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ocarina_clay) {
            matByName.mat_ocarina_clay.color.set(p.clay);
            const rVal = applied.clayFinish === 'cobalt_glaze' || applied.clayFinish === 'jade_celadon' ? 0.56 : 0.78;
            setBasePbr(matByName.mat_ocarina_clay, { roughness: rVal });
        }
        if (matByName.mat_ocarina_glaze) matByName.mat_ocarina_glaze.color.set(p.glaze);
        if (matByName.mat_ocarina_brass) matByName.mat_ocarina_brass.color.set(p.brass);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        if (matByName.mat_lanyard_cord) matByName.mat_lanyard_cord.color.set(p.cord);
        if (matByName.mat_resonance_gem) {
            matByName.mat_resonance_gem.color.set(g);
            setDayEmissive(matByName.mat_resonance_gem, g, 0.22);
            setNightEmissive(matByName.mat_resonance_gem, g, 1.35);
        }
    });

    const evalBodySlice = (u) => {
        const t = Math.max(0.001, Math.min(0.999, u));
        const x = -L.bodyHalfLen + t * (2 * L.bodyHalfLen);
        const zC = -0.024 * S * Math.sin(t * Math.PI) + 0.014 * S * (t - 0.5);
        const yC = L.bodyCenterY + 0.014 * S * Math.sin(t * Math.PI);
        const env = Math.pow(Math.sin(Math.pow(t, 0.68) * Math.PI), 0.78);
        const rY = L.rBodyY * (0.14 + 0.86 * env);
        const rZ = L.rBodyZ * (0.14 + 0.86 * env);
        return { x, yC, zC, rY, rZ };
    };

    const ocarinaGroup = makeGroup('ocarina_assembly');
    animGroup.add(ocarinaGroup);

    const makeBodyProfile = (segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const c = Math.cos(a), s = Math.sin(a);
            const flatBot = c < 0 ? 0.88 : 1.04;
            pts.push([c * flatBot, s]);
        }
        return pts;
    };
    const bodyProf = makeBodyProfile(18);
    const spinePts = [];
    const bodyStations = [];
    const stationCount = 12;
    for (let i = 0; i <= stationCount; i++) {
        const u = i / stationCount;
        const sl = evalBodySlice(u);
        spinePts.push([sl.x, sl.yC, sl.zC]);
        const endCap = (i === 0 || i === stationCount) ? 0.18 : 1.0;
        bodyStations.push({ t: u, profile: bodyProf, scaleX: sl.rY * endCap, scaleY: sl.rZ * endCap });
    }
    const bodyGeo = makeLoftSurface(spinePts, bodyStations, {
        tubularSeg: 24, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh('ocarina_clay_body', bodyGeo, matClay));
    ocarinaGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bandPts = [];
    const bandStations = [];
    for (let i = 0; i <= 4; i++) {
        const u = 0.24 + (i / 4) * 0.14;
        const sl = evalBodySlice(u);
        bandPts.push([sl.x, sl.yC, sl.zC]);
        const swell = Math.sin((i / 4) * Math.PI) * 0.004 * S;
        bandStations.push({ t: i / 4, profile: bodyProf, scaleX: sl.rY + 0.005 * S + swell, scaleY: sl.rZ + 0.005 * S + swell });
    }
    const bandGeo = bakeConvexEdgeHighlight(makeLoftSurface(bandPts, bandStations, {
        tubularSeg: 10, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    ocarinaGroup.add(markNamedPart(makeMesh('ocarina_glaze_band', bandGeo, matGlaze)));
    bandGeo.dispose();

    const tailBandPts = [];
    const tailBandStations = [];
    for (let i = 0; i <= 3; i++) {
        const u = 0.72 + (i / 3) * 0.08;
        const sl = evalBodySlice(u);
        tailBandPts.push([sl.x, sl.yC, sl.zC]);
        tailBandStations.push({ t: i / 3, profile: bodyProf, scaleX: sl.rY + 0.0045 * S, scaleY: sl.rZ + 0.0045 * S });
    }
    const tailBandGeo = bakeConvexEdgeHighlight(makeLoftSurface(tailBandPts, tailBandStations, {
        tubularSeg: 6, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    ocarinaGroup.add(makeMesh('ocarina_tail_glaze_ring', tailBandGeo, matGlaze));
    tailBandGeo.dispose();

    const mSl = evalBodySlice(0.37);
    const mouthBaseZ = mSl.zC + mSl.rZ * 0.42;
    const mouthExitZ = mSl.zC + mSl.rZ * 0.94;
    const mouthTipZ = mSl.zC + mSl.rZ + L.mouthLen;
    const mouthY = mSl.yC - mSl.rY * 0.14;
    const rectRoundProf = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        rectRoundProf.push([Math.sign(c) * Math.pow(Math.abs(c), 0.72), Math.sign(s) * Math.pow(Math.abs(s), 0.72)]);
    }
    const mouthGeo = makeLoftSurface(
        [[mSl.x, mouthY + 0.004 * S, mouthBaseZ], [mSl.x, mouthY, mouthExitZ + L.mouthLen * 0.45], [mSl.x, mouthY - 0.005 * S, mouthTipZ]],
        [
            { t: 0.0, profile: rectRoundProf, scaleX: L.mouthW * 0.68, scaleY: L.mouthH * 0.72 },
            { t: 0.55, profile: rectRoundProf, scaleX: L.mouthW * 0.54, scaleY: L.mouthH * 0.56 },
            { t: 1.0, profile: rectRoundProf, scaleX: L.mouthW * 0.44, scaleY: L.mouthH * 0.42 }
        ],
        { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    ocarinaGroup.add(markNamedPart(makeMesh('ocarina_mouthpiece', mouthGeo, matClay)));
    mouthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[mSl.x, mouthY + 0.002 * S, mouthExitZ - 0.010 * S], [mSl.x, mouthY + 0.001 * S, mouthExitZ + 0.014 * S]],
        [
            { t: 0.0, profile: rectRoundProf, scaleX: L.mouthW * 0.66, scaleY: L.mouthH * 0.70 },
            { t: 1.0, profile: rectRoundProf, scaleX: L.mouthW * 0.62, scaleY: L.mouthH * 0.66 }
        ],
        { tubularSeg: 4, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    ocarinaGroup.add(markNamedPart(makeMesh('ocarina_mouth_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const tipLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.96, L.mouthH * 0.92, 0.014 * S, 0.004 * S, 1, 2.3));
    const tipLip = makeMesh('ocarina_mouth_tip_glaze', tipLipGeo, matGlaze);
    tipLip.position.set(mSl.x, mouthY - 0.005 * S, mouthTipZ - 0.004 * S);
    ocarinaGroup.add(tipLip);
    tipLipGeo.dispose();

    const slotGeo = makeRoundedBox(L.mouthW * 0.56, L.mouthH * 0.28, 0.008 * S, 0.0015 * S, 1, 2.2);
    const slotMesh = makeMesh('ocarina_windway_slot', slotGeo, matBore, false);
    slotMesh.position.set(mSl.x, mouthY - 0.005 * S, mouthTipZ + 0.0025 * S);
    ocarinaGroup.add(slotMesh);
    slotGeo.dispose();

    const labiumFrameGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    const labiumFrame = makeMesh('ocarina_labium_frame', labiumFrameGeo, matGlaze);
    labiumFrame.position.set(mSl.x, mSl.yC - mSl.rY * 0.84, mSl.zC + mSl.rZ * 0.42);
    labiumFrame.rotation.x = 0.28;
    ocarinaGroup.add(labiumFrame);
    labiumFrameGeo.dispose();

    const labiumVentGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.0);
    const labiumVent = makeMesh('ocarina_labium_vent', labiumVentGeo, matBore, false);
    labiumVent.position.set(mSl.x, mSl.yC - mSl.rY * 0.89, mSl.zC + mSl.rZ * 0.43);
    labiumVent.rotation.x = 0.28;
    ocarinaGroup.add(labiumVent);
    labiumVentGeo.dispose();

    const addFingerHole = (name, u, zFrac, rHole, isBottom) => {
        const sl = evalBodySlice(u);
        const slNext = evalBodySlice(Math.min(0.98, u + 0.03));
        const slopeX = Math.atan2((slNext.yC + (isBottom ? -slNext.rY : slNext.rY)) - (sl.yC + (isBottom ? -sl.rY : sl.rY)), slNext.x - sl.x);
        const zOff = zFrac * sl.rZ;
        const domeFrac = Math.sqrt(Math.max(0.15, 1 - zFrac * zFrac));
        const ySurf = sl.yC + (isBottom ? -sl.rY * 0.88 : sl.rY * 1.03) * domeFrac;
        const slopeZ = Math.atan2(zFrac * sl.rY, domeFrac * sl.rZ) * (isBottom ? -1 : 1);

        const holeGroup = makeGroup(`${name}_grp`);
        holeGroup.position.set(sl.x, ySurf, sl.zC + zOff);
        holeGroup.rotation.set(slopeZ, 0, isBottom ? Math.PI - slopeX : slopeX);

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rHole * 0.88, -0.008 * S], [rHole * 1.48, -0.008 * S],
            [rHole * 1.46, 0.003 * S], [rHole * 1.15, 0.006 * S],
            [rHole * 0.88, 0.004 * S], [rHole * 0.88, -0.008 * S]
        ], 12));
        holeGroup.add(makeMesh(`${name}_rim`, rimGeo, matGlaze));
        rimGeo.dispose();

        const wellGeo = makeLatheProfile([
            [0, -0.006 * S], [rHole * 0.92, -0.006 * S],
            [rHole * 0.92, 0.0025 * S], [0, 0.0025 * S]
        ], 10);
        holeGroup.add(makeMesh(`${name}_well`, wellGeo, matBore, false));
        wellGeo.dispose();

        ocarinaGroup.add(holeGroup);
    };

    const topHoles = [
        ['hole_l1', 0.16, -0.18, 0.0115 * S],
        ['hole_l2', 0.25, -0.32, 0.0125 * S],
        ['hole_l3', 0.35, -0.34, 0.0130 * S],
        ['hole_l4', 0.45, -0.24, 0.0115 * S],
        ['hole_sub_l', 0.31, -0.04, 0.0072 * S],
        ['hole_r1', 0.54, 0.14, 0.0120 * S],
        ['hole_r2', 0.63, 0.06, 0.0115 * S],
        ['hole_r3', 0.72, -0.06, 0.0102 * S],
        ['hole_r4', 0.81, -0.16, 0.0092 * S],
        ['hole_sub_r', 0.59, -0.18, 0.0070 * S]
    ];
    for (const [hName, hu, hz, hr] of topHoles) {
        addFingerHole(hName, hu, hz, hr, false);
    }
    addFingerHole('hole_thumb_l', 0.24, -0.22, 0.0110 * S, true);
    addFingerHole('hole_thumb_r', 0.56, -0.18, 0.0105 * S, true);

    const crestSl = evalBodySlice(0.20);
    const crestBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rMedallion, -0.012 * S],
        [L.rMedallion * 0.96, 0.006 * S], [0, 0.006 * S]
    ], 16));
    const crestBoss = markNamedPart(makeMesh('ocarina_crest_boss', crestBossGeo, matBrass));
    crestBoss.position.set(crestSl.x - 0.008 * S, crestSl.yC + crestSl.rY * 0.38, crestSl.zC + crestSl.rZ * 0.78);
    crestBoss.rotation.set(1.08, -0.32, 0.18);
    ocarinaGroup.add(crestBoss);
    crestBossGeo.dispose();

    mountSurfaceDecal('ocarina_crest_decal', crestBoss, matCrestDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, clampToHost: true
    });

    const corePivot = mountPivotAtLocal('core_pivot', ocarinaGroup, [
        crestSl.x - 0.008 * S, crestSl.yC + crestSl.rY * 0.42, crestSl.zC + crestSl.rZ * 0.88
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const gemGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rGem, 0], [L.rGem * 0.65, 0.007 * S], [0, 0.010 * S]
    ], 10);
    const gemMesh = markNamedPart(makeMesh('ocarina_resonance_gem', gemGeo, matGlow, false));
    gemMesh.rotation.set(1.08, -0.32, 0.18);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const inlayGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sl = evalBodySlice(0.31);
        const dot = makeMesh(`ocarina_rune_dot_${i + 1}`, inlayGeo, matGlow, false);
        dot.position.set(sl.x, sl.yC + Math.cos(a) * (sl.rY + 0.006 * S), sl.zC + Math.sin(a) * (sl.rZ + 0.006 * S));
        ocarinaGroup.add(dot);
    }
    inlayGeo.dispose();

    const rearSl = evalBodySlice(0.46);
    const kilnStampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.020 * S, -0.008 * S], [0.018 * S, 0.005 * S], [0, 0.005 * S]
    ], 12));
    const kilnStamp = makeMesh('ocarina_kiln_stamp', kilnStampGeo, matGlaze);
    kilnStamp.position.set(rearSl.x, rearSl.yC - rearSl.rY * 0.12, rearSl.zC - rearSl.rZ * 0.90);
    kilnStamp.rotation.set(-Math.PI * 0.52, 0, 0);
    ocarinaGroup.add(kilnStamp);
    kilnStampGeo.dispose();

    const tailSl = evalBodySlice(0.95);
    const eyeletGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [tailSl.x - 0.010 * S, tailSl.yC, tailSl.zC],
        [tailSl.x + 0.016 * S, tailSl.yC + 0.010 * S, tailSl.zC],
        [tailSl.x + 0.026 * S, tailSl.yC, tailSl.zC],
        [tailSl.x + 0.016 * S, tailSl.yC - 0.010 * S, tailSl.zC],
        [tailSl.x - 0.010 * S, tailSl.yC, tailSl.zC]
    ], 0.0042 * S, 12, 8));
    ocarinaGroup.add(markNamedPart(makeMesh('ocarina_tail_eyelet', eyeletGeo, matBrass)));
    eyeletGeo.dispose();

    if (hasLanyard) {
        const cordAnchorX = tailSl.x + 0.022 * S;
        const cordAnchorY = tailSl.yC;
        const cordAnchorZ = tailSl.zC;
        const cordDrop = hasDisplayStand ? 0.072 * S : 0.036 * S;
        const cordPts = [
            [cordAnchorX, cordAnchorY, cordAnchorZ],
            [cordAnchorX + 0.032 * S, cordAnchorY - cordDrop * 0.35, cordAnchorZ - 0.018 * S],
            [cordAnchorX + 0.018 * S, cordAnchorY - cordDrop * 0.85, cordAnchorZ - 0.052 * S],
            [cordAnchorX - 0.034 * S, cordAnchorY - cordDrop * 0.92, cordAnchorZ - 0.064 * S],
            [cordAnchorX - 0.062 * S, cordAnchorY - cordDrop * 0.55, cordAnchorZ - 0.044 * S],
            [cordAnchorX - 0.020 * S, cordAnchorY - cordDrop * 0.25, cordAnchorZ - 0.012 * S],
            [cordAnchorX, cordAnchorY, cordAnchorZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0046 * S, 18, 6);
        animGroup.add(markNamedPart(makeMesh('ocarina_lanyard_cord', cordGeo, matCord)));
        cordGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.011 * S], [0.009 * S, -0.011 * S], [0.014 * S, 0],
            [0.009 * S, 0.011 * S], [0, 0.011 * S]
        ], 12));
        const beadMesh = makeMesh('ocarina_lanyard_bead', beadGeo, matGlaze);
        beadMesh.position.set(cordAnchorX + 0.024 * S, cordAnchorY - cordDrop * 0.28, cordAnchorZ - 0.012 * S);
        beadMesh.rotation.z = -0.35;
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const tasselLen = hasDisplayStand ? 0.068 * S : 0.042 * S;
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [
            cordAnchorX + 0.026 * S, cordAnchorY - cordDrop * 0.38, cordAnchorZ - 0.016 * S
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
        makeSkinnedTube('ocarina_tassel', [
            [0, 0, 0],
            [0.004 * S, -tasselLen * 0.45, -0.004 * S],
            [0.008 * S, -tasselLen, -0.008 * S]
        ], [0.005 * S, 0.010 * S, 0.013 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            ignoreGroundAlign: true, tubularSeg: 10, radialSeg: 8
        });
    }

    let standGroup = null;
    if (hasDisplayStand) {
        standGroup = makeGroup('ocarina_display_stand');
        animGroup.add(standGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.008 * S, 2, 2.35));
        const baseMesh = markNamedPart(makeMesh('stand_wood_base', baseGeo, matWood));
        baseMesh.position.set(-0.01 * S, L.standBaseH * 0.5, -0.006 * S);
        standGroup.add(baseMesh);
        baseGeo.dispose();

        const feltRecessGeo = makeRecessedPanel(L.standW * 0.84, 0.009 * S, L.standD * 0.72, 0.010 * S, 0.004 * S, 0.002 * S, { upAxis: '+y' });
        const feltRecess = makeMesh('stand_felt_inlay', feltRecessGeo, matFelt);
        feltRecess.position.set(-0.01 * S, L.standBaseH + 0.002 * S, -0.006 * S);
        standGroup.add(feltRecess);
        feltRecessGeo.dispose();

        const cradleSpecs = [
            { name: 'stand_cradle_l', u: 0.25 },
            { name: 'stand_cradle_r', u: 0.70 }
        ];
        for (const cs of cradleSpecs) {
            const sl = evalBodySlice(cs.u);
            const seatY = sl.yC - sl.rY * 0.78;
            const postH = seatY - L.standBaseH + 0.012 * S;
            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, postH, 0.036 * S, 0.005 * S, 1, 2.3));
            const post = markNamedPart(makeMesh(cs.name, postGeo, matWood));
            post.position.set(sl.x, L.standBaseH + postH * 0.5 - 0.005 * S, sl.zC);
            standGroup.add(post);
            postGeo.dispose();

            const forkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sl.x, seatY + 0.024 * S, sl.zC - sl.rZ * 0.62],
                [sl.x, seatY - 0.004 * S, sl.zC],
                [sl.x, seatY + 0.024 * S, sl.zC + sl.rZ * 0.62]
            ], 0.0085 * S, 10, 8, { profile: 'strap' }));
            standGroup.add(makeMesh(`${cs.name}_yoke`, forkGeo, matWood));
            forkGeo.dispose();
        }

        const pinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [idx, px, pz] of [
            [1, -L.standW * 0.42, L.standD * 0.38],
            [2, L.standW * 0.42, L.standD * 0.38],
            [3, -L.standW * 0.42, -L.standD * 0.38],
            [4, L.standW * 0.42, -L.standD * 0.38]
        ]) {
            const pin = makeMesh(`stand_corner_pin_${idx}`, pinGeo, matBrass);
            pin.position.set(-0.01 * S + px, L.standBaseH + 0.002 * S, -0.006 * S + pz);
            standGroup.add(pin);
        }
        pinGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.2));
        const plaqueMesh = makeMesh('stand_name_plaque', plaqueGeo, matBrass);
        plaqueMesh.position.set(-0.01 * S, L.standBaseH * 0.52, -0.006 * S + L.standD * 0.5 + 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.020 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, clampToHost: true
        });
    }

    const tiltSeed = (rand() - 0.5) * 0.03;
    ocarinaGroup.rotation.y = tiltSeed;

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(ocarinaGroup, { name: 'col_ocarina_body', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_ocarina_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}