// Asset: golden_hourglass_relic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'golden_hourglass_relic',
    name: 'Golden Hourglass Relic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'time_artifact'],
    sceneTags: ['hourglass', 'relic', 'golden', 'time', 'loot', 'pickup', 'fantasy', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sandProgress: { type: 'number', group: 'proportion', default: 0.62, min: 0.20, max: 0.85, step: 0.05 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chronos Sovereign Relic',
            values: { rarity: 'legendary', accentColor: '', sandProgress: 0.62, pillarCount: 4, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sands Vessel',
            values: { rarity: 'rare', accentColor: '', sandProgress: 0.30, pillarCount: 3, hasOrbitRings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Astral Hourglass',
            values: { rarity: 'legendary', accentColor: '', sandProgress: 0.80, pillarCount: 4, hasOrbitRings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Chronos Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', sandProgress: 0.55, pillarCount: 4, hasOrbitRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Pillar Crimson Relic',
            values: { rarity: 'epic', accentColor: '#FF3B6B', sandProgress: 0.25, pillarCount: 3, hasOrbitRings: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sandProgress = clamp(options.sandProgress, 0.20, 0.85, 0.62);
    const pillarCount = clampInt(options.pillarCount, 3, 4, 4);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sandProgress, pillarCount, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#B8C4D0', bronze: '#3A414A', velvet: '#274E8A', wood: '#5A402C', sand: '#38BDF8', gem: '#00E5FF' },
        epic: { gold: '#D4A24C', bronze: '#4A3656', velvet: '#58296E', wood: '#5A3A22', sand: '#C084FC', gem: '#A855F7' },
        legendary: { gold: '#E6B84C', bronze: '#4D3624', velvet: '#8C2332', wood: '#52341E', sand: '#FFB838', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const sandHex = resolveHex(accentColor, pal.sand);
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rBase: 0.132 * S,
        baseH: 0.064 * S,
        rBulb: 0.092 * S,
        rWaist: 0.017 * S,
        glassBotY: 0.056 * S,
        glassH: 0.274 * S,
        glassMidY: 0.193 * S,
        glassTopY: 0.330 * S,
        capBotY: 0.324 * S,
        capH: 0.056 * S,
        capTopY: 0.380 * S,
        rCap: 0.128 * S,
        rPillarRing: 0.114 * S,
        rPillar: 0.010 * S,
        rRing1: 0.166 * S,
        rRing2: 0.190 * S,
        pillarCount,
        hasOrbitRings
    });

    const matGold = makeMat('mat_relic_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_relic_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matVelvet = makeMat('mat_relic_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_relic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_relic_glass', 'glass_clear', {
        color: '#DFF6FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.36,
        side: THREE.FrontSide, depthWrite: false
    });
    const matSand = makeMat('mat_relic_sand', 'emissive_core', {
        color: sandHex, roughness: 0.34, metalness: 0.16,
        emissive: sandHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
        dayEmissive: sandHex, dayEmissiveIntensity: 0.36,
        nightEmissive: sandHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGem = makeMat('mat_relic_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.22,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.45,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRing = makeMat('mat_relic_ring', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDial = makeCanvasDecal('mat_relic_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B2118';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        const numerals = ['XII', 'III', 'VI', 'IX'];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const inner = i % 3 === 0 ? r * 0.68 : r * 0.76;
            ctx.strokeStyle = i % 3 === 0 ? '#FFE299' : '#C4943A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.018 : w * 0.010;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFE299';
        ctx.font = `bold ${Math.round(w * 0.09)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 - 0.5) * Math.PI;
            ctx.fillText(numerals[i], cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44, w * 0.22);
        }
        ctx.fillStyle = '#FFB838';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.30, metalness: 0.35,
        dayEmissive: '#FFB838', dayEmissiveIntensity: 0.12,
        nightEmissive: sandHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const sHex = rHex(applied.accentColor, p.sand);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_relic_gold) matByName.mat_relic_gold.color.set(p.gold);
        if (matByName.mat_relic_ring) matByName.mat_relic_ring.color.set(p.gold);
        if (matByName.mat_relic_bronze) matByName.mat_relic_bronze.color.set(p.bronze);
        if (matByName.mat_relic_velvet) matByName.mat_relic_velvet.color.set(p.velvet);
        if (matByName.mat_relic_wood) matByName.mat_relic_wood.color.set(p.wood);
        if (matByName.mat_relic_sand) {
            matByName.mat_relic_sand.color.set(sHex);
            setDayEmissive(matByName.mat_relic_sand, sHex, 0.36);
            setNightEmissive(matByName.mat_relic_sand, sHex, 1.35);
        }
        if (matByName.mat_relic_gem) {
            matByName.mat_relic_gem.color.set(gHex);
            setDayEmissive(matByName.mat_relic_gem, gHex, 0.45);
            setNightEmissive(matByName.mat_relic_gem, gHex, 1.55);
        }
        if (matByName.mat_relic_dial) {
            setNightEmissive(matByName.mat_relic_dial, sHex, 0.85);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.glassMidY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.1 }
    });

    const segMain = lodSeg(18, 12);
    const baseFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, 0.014 * S],
        [L.rBase * 0.92, 0.024 * S],
        [L.rBase * 0.94, 0.036 * S],
        [L.rBase * 0.82, 0.044 * S],
        [0, 0.044 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('relic_base_foot', baseFootGeo, matGold)));
    baseFootGeo.dispose();

    const baseWoodGeo = makeLatheProfile([
        [0, 0.036 * S],
        [L.rBase * 0.86, 0.036 * S],
        [L.rBase * 0.82, L.baseH - 0.006 * S],
        [L.rBase * 0.74, L.baseH],
        [0, L.baseH]
    ], segMain);
    animGroup.add(markNamedPart(makeMesh('relic_base_wood_tier', baseWoodGeo, matWood)));
    baseWoodGeo.dispose();

    const baseVelvetGeo = makeLatheProfile([
        [0, L.baseH - 0.006 * S],
        [L.rBulb * 0.86, L.baseH - 0.006 * S],
        [L.rBulb * 0.82, L.baseH + 0.007 * S],
        [0, L.baseH + 0.007 * S]
    ], segMain);
    animGroup.add(makeMesh('relic_base_velvet_pad', baseVelvetGeo, matVelvet));
    baseVelvetGeo.dispose();

    const footClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.046 * S, 0.007 * S, 2, 2.3));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI * 0.25;
        const claw = makeMesh(`relic_base_foot_claw_${i + 1}`, footClawGeo, matBronze);
        claw.position.set(Math.cos(ang) * (L.rBase * 0.88), 0.013 * S, Math.sin(ang) * (L.rBase * 0.88));
        claw.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(claw);
    }
    footClawGeo.dispose();

    const evalGlassR = (u) => {
        const d = Math.abs(u - 0.5) * 2;
        const lobe = Math.sin(Math.pow(d, 0.72) * Math.PI * 0.92);
        return L.rWaist + (L.rBulb - L.rWaist) * Math.max(0, lobe);
    };

    const glassPts = [[0, L.glassBotY], [L.rBulb * 0.58, L.glassBotY]];
    const glassSteps = 14;
    for (let i = 0; i <= glassSteps; i++) {
        const u = i / glassSteps;
        const y = L.glassBotY + u * L.glassH;
        const r = u === 0 || u === 1 ? L.rBulb * 0.62 : evalGlassR(u);
        glassPts.push([r, y]);
    }
    glassPts.push([L.rBulb * 0.58, L.glassTopY], [0, L.glassTopY]);
    const glassGeo = makeLatheProfile(glassPts, lodSeg(20, 14));
    animGroup.add(markNamedPart(makeMesh('relic_glass_bulbs', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const lowerBaseY = L.glassBotY + 0.013 * S;
    const lowerMaxH = (L.glassMidY - lowerBaseY) * 0.84;
    const lowerH = lowerMaxH * (0.35 + 0.65 * sandProgress);
    const lowerTopY = lowerBaseY + lowerH;
    const lowerR = L.rBulb * (0.76 + 0.08 * sandProgress);
    const sandLowGeo = makeLatheProfile([
        [0, lowerBaseY],
        [L.rBulb * 0.56, lowerBaseY],
        [lowerR, lowerBaseY + lowerH * 0.34],
        [lowerR * 0.54, lowerBaseY + lowerH * 0.72],
        [0.008 * S, lowerTopY],
        [0, lowerTopY]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('relic_sand_lower', sandLowGeo, matSand, false)));
    sandLowGeo.dispose();

    const upperFrac = 1.0 - sandProgress;
    const upperNeckY = L.glassMidY + 0.012 * S;
    const upperSpan = (L.glassTopY - 0.022 * S - upperNeckY) * (0.36 + 0.64 * upperFrac);
    const upperTopY = upperNeckY + upperSpan;
    const upperU = (upperTopY - L.glassBotY) / L.glassH;
    const upperRimR = Math.min(L.rBulb * 0.84, evalGlassR(upperU) * 0.84);
    const sandUpGeo = makeLatheProfile([
        [0, upperNeckY],
        [L.rWaist * 0.52, upperNeckY],
        [upperRimR * 0.62, upperNeckY + upperSpan * 0.42],
        [upperRimR, upperTopY],
        [upperRimR * 0.42, upperTopY - 0.010 * S],
        [0, upperTopY - 0.016 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('relic_sand_upper', sandUpGeo, matSand, false)));
    sandUpGeo.dispose();

    const streamGeo = makeTaperedTube([
        [0, upperNeckY - L.glassMidY + 0.004 * S, 0],
        [0, 0, 0],
        [0, lowerTopY - L.glassMidY - 0.004 * S, 0]
    ], [0.0048 * S, 0.0032 * S, 0.0042 * S], 8, 6);
    corePivot.add(markNamedPart(makeMesh('relic_sand_stream', streamGeo, matSand, false)));
    streamGeo.dispose();

    const moteGeo = new THREE.SphereGeometry(0.0065 * S, 6, 5);
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.026, -0.048, 0.018, 1.0],
        [2, -0.024, -0.032, -0.020, 0.82],
        [3, 0.016, 0.044, -0.022, 0.88],
        [4, -0.020, 0.028, 0.024, 0.75]
    ]) {
        const mote = makeMesh(`relic_chrono_mote_${mi}`, moteGeo, matGem, false);
        mote.position.set(mx * S, my * S, mz * S);
        mote.scale.setScalar(ms);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist + 0.004 * S, L.glassMidY - 0.018 * S],
        [L.rWaist + 0.018 * S, L.glassMidY - 0.014 * S],
        [L.rWaist + 0.024 * S, L.glassMidY],
        [L.rWaist + 0.018 * S, L.glassMidY + 0.014 * S],
        [L.rWaist + 0.004 * S, L.glassMidY + 0.018 * S]
    ], lodSeg(14, 10)));
    animGroup.add(markNamedPart(makeMesh('relic_waist_collar', waistGeo, matGold)));
    waistGeo.dispose();

    const waistGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const waistGemFront = makeMesh('relic_waist_core_gem', waistGemGeo, matGem);
    waistGemFront.position.set(0, 0, L.rWaist + 0.022 * S);
    waistGemFront.scale.set(0.85, 1.25, 0.65);
    corePivot.add(markNamedPart(waistGemFront));

    const waistSealBack = makeMesh('relic_waist_rear_seal', waistGemGeo, matBronze);
    waistSealBack.position.set(0, L.glassMidY, -(L.rWaist + 0.020 * S));
    waistSealBack.scale.set(0.95, 1.10, 0.55);
    animGroup.add(waistSealBack);
    waistGemGeo.dispose();

    const capPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capBotY],
        [L.rCap * 0.80, L.capBotY],
        [L.rCap * 0.96, L.capBotY + 0.010 * S],
        [L.rCap, L.capBotY + 0.024 * S],
        [L.rCap * 0.92, L.capBotY + 0.036 * S],
        [L.rCap * 0.84, L.capTopY - 0.010 * S],
        [0, L.capTopY - 0.010 * S]
    ], segMain));
    animGroup.add(markNamedPart(makeMesh('relic_cap_plinth', capPlinthGeo, matGold)));
    capPlinthGeo.dispose();

    const capWoodGeo = makeLatheProfile([
        [0, L.capTopY - 0.014 * S],
        [L.rCap * 0.78, L.capTopY - 0.014 * S],
        [L.rCap * 0.74, L.capTopY],
        [0, L.capTopY]
    ], segMain);
    const capWoodMesh = markNamedPart(makeMesh('relic_cap_wood_tier', capWoodGeo, matWood));
    animGroup.add(capWoodMesh);
    capWoodGeo.dispose();

    const dialPlateR = L.rCap * 0.62;
    const dialPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capTopY - 0.004 * S],
        [dialPlateR, L.capTopY - 0.004 * S],
        [dialPlateR * 0.96, L.capTopY + 0.006 * S],
        [0, L.capTopY + 0.006 * S]
    ], segMain));
    const dialPlateMesh = markNamedPart(makeMesh('relic_cap_dial_plate', dialPlateGeo, matGold));
    animGroup.add(dialPlateMesh);
    dialPlateGeo.dispose();

    const dialSize = dialPlateR * 1.72;
    mountSurfaceDecal('relic_cap_sundial_decal', dialPlateMesh, matDial, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const pBotY = L.baseH - 0.012 * S;
    const pTopY = L.capBotY + 0.012 * S;
    const pMidY = (pBotY + pTopY) * 0.5;
    const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pBotY],
        [L.rPillar * 1.55, pBotY],
        [L.rPillar * 1.55, pBotY + 0.020 * S],
        [L.rPillar * 1.05, pBotY + 0.032 * S],
        [L.rPillar * 0.92, pMidY - 0.022 * S],
        [L.rPillar * 1.48, pMidY],
        [L.rPillar * 0.92, pMidY + 0.022 * S],
        [L.rPillar * 1.05, pTopY - 0.032 * S],
        [L.rPillar * 1.55, pTopY - 0.020 * S],
        [L.rPillar * 1.55, pTopY],
        [0, pTopY]
    ], lodSeg(10, 8)));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capTopY - 0.008 * S],
        [L.rPillar * 1.35, L.capTopY - 0.008 * S],
        [L.rPillar * 0.85, L.capTopY + 0.010 * S],
        [L.rPillar * 1.25, L.capTopY + 0.022 * S],
        [0, L.capTopY + 0.034 * S]
    ], lodSeg(10, 8)));

    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPillarRing;
        const pz = Math.sin(ang) * L.rPillarRing;
        const pillar = makeMesh(`relic_pillar_shaft_${i + 1}`, pillarGeo, matGold);
        pillar.position.set(px, 0, pz);
        animGroup.add(markNamedPart(pillar));

        const finial = makeMesh(`relic_pillar_finial_${i + 1}`, finialGeo, matBronze);
        finial.position.set(px * 0.92, 0, pz * 0.92);
        animGroup.add(finial);
    }
    pillarGeo.dispose();
    finialGeo.dispose();

    const archPts = [];
    const archSpanX = L.rCap * 0.72;
    const archPeakY = L.capTopY + 0.068 * S;
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = Math.PI * (1 - t);
        archPts.push([Math.cos(ang) * archSpanX, L.capTopY - 0.006 * S + Math.sin(ang) * (archPeakY - L.capTopY + 0.006 * S), 0]);
    }
    const archGeo = makeTaperedTube(archPts, [0.008 * S, 0.011 * S, 0.008 * S], 14, 8, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('relic_crown_arch', archGeo, matGold)));
    archGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, archPeakY - 0.008 * S],
        [0.020 * S, archPeakY - 0.004 * S],
        [0.024 * S, archPeakY + 0.008 * S],
        [0.014 * S, archPeakY + 0.012 * S],
        [0, archPeakY + 0.008 * S]
    ], 10));
    animGroup.add(makeMesh('relic_crown_bezel', bezelGeo, matBronze));
    bezelGeo.dispose();

    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const crownGem = makeMesh('relic_crown_gem', crownGemGeo, matGem);
    crownGem.position.set(0, archPeakY + 0.022 * S, 0);
    crownGem.scale.set(0.88, 1.35, 0.88);
    animGroup.add(markNamedPart(crownGem));
    crownGemGeo.dispose();

    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.glassMidY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.20] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0072 * S, 8, lodSeg(28, 18));
        ring1Geo.rotateX(Math.PI * 0.5);
        ring1Offset.add(markNamedPart(makeMesh('relic_orbit_ring_1', ring1Geo, matRing)));
        ring1Geo.dispose();

        const node1Geo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const node = makeMesh(`relic_orbit_gem_1_${idx + 1}`, node1Geo, matGem);
            node.position.set(sgn * L.rRing1, 0, 0);
            node.scale.set(0.9, 1.25, 0.9);
            ring1Offset.add(node);
        }
        node1Geo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.glassMidY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0, -0.26] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0058 * S, 8, lodSeg(30, 20));
        ring2Geo.rotateX(Math.PI * 0.5);
        ring2Offset.add(markNamedPart(makeMesh('relic_orbit_ring_2', ring2Geo, matRing)));
        ring2Geo.dispose();

        const bead2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const bead = makeMesh(`relic_orbit_bead_2_${idx + 1}`, bead2Geo, matBronze);
            bead.position.set(0, 0, sgn * L.rRing2);
            ring2Offset.add(bead);
        }
        bead2Geo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.glassMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_hourglass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}