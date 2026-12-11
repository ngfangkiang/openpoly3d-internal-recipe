// Asset: stepped_stone_aqueduct_sluice | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Stepped Greco-Roman stone aqueduct with interactive sliding sluice gate, side winch, and tiered waterfall basin.

export const meta = {
    id: 'stepped_stone_aqueduct_sluice',
    name: 'Stepped Stone Aqueduct Waterfall Sluice',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'interactive_sluice', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['aqueduct', 'waterfall', 'sluice', 'stone', 'greco_roman', 'waterworks', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_azure', options: ['travertine_azure', 'mossy_basalt', 'terracotta_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        hasWinchAndLantern: { type: 'boolean', group: 'structure', default: true },
        gateOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Sluice', values: { colorway: 'travertine_azure', accentColor: '', channelWidth: 2.2, hasWinchAndLantern: true, gateOpen: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Weir', values: { colorway: 'travertine_azure', accentColor: '', channelWidth: 1.8, hasWinchAndLantern: false, gateOpen: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Oasis Cascade', values: { colorway: 'terracotta_oasis', accentColor: '', channelWidth: 2.6, hasWinchAndLantern: true, gateOpen: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Basalt Falls', values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', channelWidth: 2.4, hasWinchAndLantern: true, gateOpen: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Ruin Spillway', values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', channelWidth: 2.4, hasWinchAndLantern: false, gateOpen: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_marble_fountain', 'stone_arch_canal_bridge', 'roman_watermill_wheelhouse', 'mossy_riverbank_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_azure', 'mossy_basalt', 'terracotta_oasis'], 'travertine_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 1.8, 2.6, 2.2);
    const hasWinchAndLantern = options.hasWinchAndLantern !== undefined ? Boolean(options.hasWinchAndLantern) : true;
    const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, channelWidth, hasWinchAndLantern, gateOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_azure: {
            stone: '#D5C7AE', stoneDark: '#9A8E7A', trim: '#C49A6C', timber: '#7A5230',
            bronze: '#C89B4B', moss: '#56A846', waterCore: '#2596BE', waterGlass: '#7EE0F8',
            foam: '#EEF9FF', glow: '#FF9E2C'
        },
        mossy_basalt: {
            stone: '#727A84', stoneDark: '#4D555E', trim: '#8C9688', timber: '#5C3D24',
            bronze: '#A88A52', moss: '#3B8C5A', waterCore: '#1D8FA3', waterGlass: '#72E6E6',
            foam: '#E8FBF8', glow: '#00E5FF'
        },
        terracotta_oasis: {
            stone: '#D9AE88', stoneDark: '#A87654', trim: '#C96342', timber: '#6E4526',
            bronze: '#D4A24C', moss: '#64A344', waterCore: '#2A9EB8', waterGlass: '#8BE2F4',
            foam: '#FFF8EC', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        channelW: channelWidth * S,
        plinthW: (channelWidth + 2.5) * S,
        plinthH: 0.28 * S,
        plinthD: 5.2 * S,
        aqueductW: (channelWidth + 1.16) * S,
        rearD: 1.56 * S,
        rearZ: -1.48 * S,
        upperDeckY: 2.74 * S,
        troughWallH: 0.68 * S,
        troughWallT: 0.36 * S,
        sluiceZ: -0.78 * S,
        lintelY: 4.18 * S,
        lintelH: 0.42 * S,
        lintelTopY: 4.39 * S,
        gateTravel: 0.62 * S,
        tier1Y: 2.02 * S,
        tier1Z: -0.26 * S,
        tier1W: (channelWidth + 0.16) * S,
        tier2Y: 1.36 * S,
        tier2Z: 0.40 * S,
        tier2W: (channelWidth + 0.34) * S,
        tier3Y: 0.76 * S,
        tier3Z: 1.04 * S,
        tier3W: (channelWidth + 0.52) * S,
        poolZ: 1.72 * S,
        poolW: (channelWidth + 1.32) * S,
        poolD: 1.48 * S,
        poolRimH: 0.34 * S,
        poolWaterY: 0.48 * S,
        upperWaterY: 3.06 * S,
        hasWinchAndLantern: hasWinchAndLantern ? 1 : 0,
        gateOpen
    });

    const matStone = makeMat('mat_aq_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_aq_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_aq_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'stone' });
    const matTimber = makeMat('mat_aq_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matBronze = makeMat('mat_aq_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matMoss = makeMat('mat_aq_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matWaterCore = makeMat('mat_aq_water_core', 'primary_surface', { color: pal.waterCore, roughness: 0.16, metalness: 0.08 });
    const matWaterGlass = makeMat('mat_aq_water_glass', 'glass_clear', {
        color: pal.waterGlass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_aq_foam', 'secondary_trim', { color: pal.foam, roughness: 0.36, metalness: 0.02 });
    const matGlow = makeMat('mat_aq_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWaterGlass, { scrollUV: [0, 0.85] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aq_stone) matByName.mat_aq_stone.color.set(p.stone);
        if (matByName.mat_aq_stone_dark) matByName.mat_aq_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_aq_trim) matByName.mat_aq_trim.color.set(p.trim);
        if (matByName.mat_aq_timber) matByName.mat_aq_timber.color.set(p.timber);
        if (matByName.mat_aq_bronze) matByName.mat_aq_bronze.color.set(p.bronze);
        if (matByName.mat_aq_moss) matByName.mat_aq_moss.color.set(p.moss);
        if (matByName.mat_aq_water_core) matByName.mat_aq_water_core.color.set(p.waterCore);
        if (matByName.mat_aq_water_glass) matByName.mat_aq_water_glass.color.set(p.waterGlass);
        if (matByName.mat_aq_foam) matByName.mat_aq_foam.color.set(p.foam);
        if (matByName.mat_aq_glow) {
            matByName.mat_aq_glow.color.set(g);
            setDayEmissive(matByName.mat_aq_glow, g, 0.22);
            setNightEmissive(matByName.mat_aq_glow, g, 1.55);
        }
    });

    // 1. Diorama Plinth & Front Plunge Basin
    const plinth = markNamedPart(makeMesh('aqueduct_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const poolFloor = makeMesh('plunge_basin_floor', makeRoundedBox(L.poolW - 0.16 * S, 0.08 * S, L.poolD - 0.16 * S, 0.02 * S, 1, 2.5), matStoneDark);
    poolFloor.position.set(0, L.plinthH + 0.02 * S, L.poolZ);
    animGroup.add(poolFloor);

    const rimThick = 0.22 * S;
    const poolFrontRim = markNamedPart(makeMesh('plunge_rim_front', bakeConvexEdgeHighlight(makeRoundedBox(L.poolW, L.poolRimH, rimThick, 0.04 * S, 2, 2.4)), matStone));
    poolFrontRim.position.set(0, L.plinthH + L.poolRimH * 0.5 - 0.02 * S, L.poolZ + L.poolD * 0.5 - rimThick * 0.5);
    animGroup.add(poolFrontRim);

    for (const sgn of [-1, 1]) {
        const sideRim = makeMesh(`plunge_rim_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.poolRimH + 0.01 * S, L.poolD - rimThick + 0.04 * S, 0.04 * S, 2, 2.4)), matStone);
        sideRim.position.set(sgn * (L.poolW * 0.5 - rimThick * 0.5), L.plinthH + L.poolRimH * 0.5 - 0.015 * S, L.poolZ - rimThick * 0.45);
        animGroup.add(sideRim);
    }

    const poolWaterCore = makeMesh('plunge_water_core', makeRoundedBox(L.poolW - rimThick * 1.85, 0.14 * S, L.poolD - rimThick * 1.45, 0.03 * S, 2, 2.5), matWaterCore);
    poolWaterCore.position.set(0, L.poolWaterY - 0.09 * S, L.poolZ - 0.04 * S);
    const poolWaterSurf = markNamedPart(makeMesh('plunge_water_surface', makeRoundedBox(L.poolW - rimThick * 1.9, 0.03 * S, L.poolD - rimThick * 1.5, 0.015 * S, 2, 2.6), matWaterGlass, false));
    poolWaterSurf.position.set(0, L.poolWaterY, L.poolZ - 0.04 * S);
    animGroup.add(poolWaterCore, poolWaterSurf);

    // 2. Rear Monumental Roman Arch Aqueduct Bridge
    const upperGroup = animGroup;
    const archHalfW = L.aqueductW * 0.5;
    const archH = L.upperDeckY - L.plinthH + 0.04 * S;
    const rArch = Math.min(L.channelW * 0.36, 0.86 * S);
    const springY = archH * 0.48;
    const archPts = [
        [-archHalfW, 0],
        [-archHalfW, archH],
        [archHalfW, archH],
        [archHalfW, 0],
        [rArch, 0],
        [rArch, springY]
    ];
    for (let k = 1; k <= 11; k++) {
        const a = (k / 12) * Math.PI;
        archPts.push([Math.cos(a) * rArch, springY + Math.sin(a) * rArch]);
    }
    archPts.push([-rArch, springY], [-rArch, 0]);

    const archBridge = markNamedPart(makeMesh('aqueduct_arch_bridge', makeBeveledExtrude(archPts, L.rearD, 0.04 * S, { axis: 'z', cornerRadius: 0.025 * S }), matStone));
    archBridge.position.set(0, L.plinthH - 0.02 * S, L.rearZ);
    upperGroup.add(archBridge);

    // Keystone & Arch Voussoir Trim on back_34 & front arch crown
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, L.rearD + 0.14 * S, 0.03 * S, 2, 2.4, 1.18));
    const keystone = makeMesh('aqueduct_arch_keystone', keystoneGeo, matTrim);
    keystone.position.set(0, L.plinthH + springY + rArch + 0.04 * S, L.rearZ);
    upperGroup.add(keystone);

    // Flanking Roman Pilasters, Bases & Stepped Cornice Capitals
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, archH + 0.06 * S, L.rearD + 0.18 * S, 0.05 * S, 2, 2.45, 0.93));
    const pierBaseGeo = makeRoundedBox(0.60 * S, 0.32 * S, L.rearD + 0.30 * S, 0.04 * S, 2, 2.45);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.22 * S, L.rearD + 0.32 * S, 0.04 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const px = sgn * (archHalfW - 0.16 * S);
        const pier = makeMesh(`aqueduct_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matStone);
        pier.position.set(px, L.plinthH + archH * 0.5, L.rearZ);
        const pBase = makeMesh(`aqueduct_pier_base_${sgn > 0 ? 'l' : 'r'}`, pierBaseGeo, matStoneDark);
        pBase.position.set(px, L.plinthH + 0.14 * S, L.rearZ);
        const pCap = makeMesh(`aqueduct_pier_cap_${sgn > 0 ? 'l' : 'r'}`, pierCapGeo, matTrim);
        pCap.position.set(px, L.upperDeckY - 0.06 * S, L.rearZ);
        upperGroup.add(pier, pBase, pCap);
    }
    pierGeo.dispose(); pierBaseGeo.dispose(); pierCapGeo.dispose();

    // Upper Open U-Channel Stone Trough (Top-Down & Back-3/4 Polish)
    const troughBed = makeMesh('aqueduct_trough_bed', makeRoundedBox(L.channelW + 0.18 * S, 0.18 * S, L.rearD + 0.16 * S, 0.03 * S, 2, 2.5), matStoneDark);
    troughBed.position.set(0, L.upperDeckY + 0.07 * S, L.rearZ + 0.04 * S);
    upperGroup.add(troughBed);

    const tWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughWallT, L.troughWallH, L.rearD + 0.14 * S, 0.04 * S, 2, 2.45, 0.94));
    const tCapGeo = makeRoundedBox(L.troughWallT + 0.10 * S, 0.14 * S, L.rearD + 0.24 * S, 0.03 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.channelW * 0.5 + L.troughWallT * 0.5 - 0.02 * S);
        const tw = makeMesh(`trough_wall_${sgn > 0 ? 'l' : 'r'}`, tWallGeo, matStone);
        tw.position.set(wx, L.upperDeckY + L.troughWallH * 0.5, L.rearZ + 0.02 * S);
        const tc = makeMesh(`trough_cap_${sgn > 0 ? 'l' : 'r'}`, tCapGeo, matTrim);
        tc.position.set(wx, L.upperDeckY + L.troughWallH + 0.05 * S, L.rearZ + 0.02 * S);
        upperGroup.add(tw, tc);
    }
    tWallGeo.dispose(); tCapGeo.dispose();

    // Rear Aqueduct Water Surface inside Upper Trough
    const upperWaterCore = makeMesh('upper_trough_water_core', makeRoundedBox(L.channelW - 0.06 * S, 0.22 * S, L.rearD + 0.04 * S, 0.02 * S, 1, 2.5), matWaterCore);
    upperWaterCore.position.set(0, L.upperWaterY - 0.13 * S, L.rearZ + 0.02 * S);
    const upperWaterSurf = makeMesh('upper_trough_water_surface', makeRoundedBox(L.channelW - 0.08 * S, 0.03 * S, L.rearD + 0.02 * S, 0.015 * S, 1, 2.6), matWaterGlass, false);
    upperWaterSurf.position.set(0, L.upperWaterY, L.rearZ + 0.02 * S);
    upperGroup.add(upperWaterCore, upperWaterSurf);

    // Rear Spandrel Medallion Plaque (Back-3/4 visual anchor)
    const emblemMat = makeCanvasDecal('mat_aq_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze; ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#F6E6C2'; ctx2d.lineWidth = w * 0.035;
        for (let row = -1; row <= 1; row++) {
            ctx2d.beginPath();
            const wy = cy + row * h * 0.13;
            for (let i = 0; i <= 24; i++) {
                const t = i / 24;
                const px = cx - r * 0.58 + t * r * 1.16;
                const py = wy + Math.sin(t * Math.PI * 4) * h * 0.035;
                if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F6E6C2';
        ctx2d.font = `bold ${Math.round(w * 0.12)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AQUA', cx, cy - r * 0.36, w * 0.58);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    // 3. Three-Tier Stepped Stone Cascade & Wing Walls
    const tierSpecs = [
        { idx: 1, yTop: L.tier1Y, zMid: L.tier1Z, w: L.tier1W, d: 0.72 * S, wallH: 0.46 * S },
        { idx: 2, yTop: L.tier2Y, zMid: L.tier2Z, w: L.tier2W, d: 0.72 * S, wallH: 0.42 * S },
        { idx: 3, yTop: L.tier3Y, zMid: L.tier3Z, w: L.tier3W, d: 0.68 * S, wallH: 0.36 * S }
    ];
    for (const ts of tierSpecs) {
        const blockH = ts.yTop - L.plinthH + 0.04 * S;
        const stepBlock = markNamedPart(makeMesh(`cascade_tier_${ts.idx}`, bakeConvexEdgeHighlight(makeRoundedBox(ts.w, blockH, ts.d, 0.05 * S, 2, 2.45)), ts.idx % 2 === 1 ? matStone : matStoneDark));
        stepBlock.position.set(0, L.plinthH + blockH * 0.5 - 0.02 * S, ts.zMid);
        animGroup.add(stepBlock);

        // Chiseled spillway lip curb
        const lipStone = makeMesh(`cascade_lip_${ts.idx}`, makeRoundedBox(ts.w + 0.06 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.4), matTrim);
        lipStone.position.set(0, ts.yTop - 0.05 * S, ts.zMid + ts.d * 0.5 - 0.06 * S);
        animGroup.add(lipStone);

        // Flanking stepped wing walls + coping stones
        const wingT = 0.32 * S;
        const wingTotalH = blockH + ts.wallH;
        for (const sgn of [-1, 1]) {
            const wx = sgn * (ts.w * 0.5 + wingT * 0.5 - 0.03 * S);
            const wing = makeMesh(`wing_wall_${ts.idx}_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(wingT, wingTotalH, ts.d + 0.04 * S, 0.04 * S, 2, 2.45)), matStone);
            wing.position.set(wx, L.plinthH + wingTotalH * 0.5 - 0.02 * S, ts.zMid);
            const cap = makeMesh(`wing_cap_${ts.idx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(wingT + 0.09 * S, 0.12 * S, ts.d + 0.12 * S, 0.03 * S, 2, 2.45), matTrim);
            cap.position.set(wx, L.plinthH + wingTotalH + 0.03 * S, ts.zMid);
            animGroup.add(wing, cap);
        }
    }

    // 4. Sluice Gate Portal (Piers, Lintel, Dentils & Articulated Sliding Gate)
    const sluicePierH = L.lintelY - L.upperDeckY + 0.10 * S;
    const sPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, sluicePierH, 0.48 * S, 0.045 * S, 2, 2.45, 0.94));
    for (const sgn of [-1, 1]) {
        const sp = markNamedPart(makeMesh(`sluice_pier_${sgn > 0 ? 'l' : 'r'}`, sPierGeo, matStone));
        sp.position.set(sgn * (L.channelW * 0.5 + 0.18 * S), L.upperDeckY + sluicePierH * 0.5 - 0.04 * S, L.sluiceZ);
        animGroup.add(sp);
    }
    sPierGeo.dispose();

    const sluiceLintel = markNamedPart(makeMesh('sluice_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.channelW + 1.06 * S, L.lintelH, 0.58 * S, 0.05 * S, 2, 2.4)), matStone));
    sluiceLintel.position.set(0, L.lintelY, L.sluiceZ);
    animGroup.add(sluiceLintel);

    const lintelCap = makeMesh('sluice_lintel_crown', makeRoundedBox(L.channelW + 1.24 * S, 0.16 * S, 0.72 * S, 0.04 * S, 2, 2.45), matTrim);
    lintelCap.position.set(0, L.lintelY + L.lintelH * 0.5 + 0.06 * S, L.sluiceZ);
    animGroup.add(lintelCap);

    // Front lintel medallion decal
    mountSurfaceDecal('aqueduct_lintel_emblem', sluiceLintel, emblemMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });
    // Back aqueduct arch medallion decal
    mountSurfaceDecal('aqueduct_rear_emblem', archBridge, emblemMat, [0.46 * S, 0.46 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.62 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Bronze rack bushings seated on lintel crown
    const bushGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.065 * S, 0.12 * S], [0, 0.12 * S]], 12);
    for (const sgn of [-1, 1]) {
        const bushing = makeMesh(`sluice_bushing_${sgn > 0 ? 'l' : 'r'}`, bushGeo, matBronze);
        bushing.position.set(sgn * (L.channelW * 0.30), L.lintelY + L.lintelH * 0.5 + 0.12 * S, L.sluiceZ);
        animGroup.add(bushing);
    }
    bushGeo.dispose();

    // Articulated Prismatic Sluice Gate Pivot (Zeroed Rest Pose)
    const sluiceGatePivot = mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.upperDeckY + 0.06 * S, L.sluiceZ], {
        role: 'sluice_gate_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.gateTravel] },
        defaultOpenRatio: gateOpen
    });
    const sluiceGateOffset = makeOffsetGroup(sluiceGatePivot, 'sluice_gate_offset', [0, 0, 0], [0, gateOpen * L.gateTravel, 0]);

    const gateW = L.channelW + 0.06 * S;
    const gateH = 0.86 * S;
    const plankH = gateH / 3;
    for (let i = 0; i < 3; i++) {
        const plank = makeMesh(`sluice_plank_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(gateW, plankH - 0.015 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matTimber);
        plank.position.set(0, plankH * (i + 0.5), 0);
        sluiceGateOffset.add(plank);
    }
    for (const [bi, by] of [[1, 0.16 * S], [2, gateH - 0.16 * S]]) {
        const brace = makeMesh(`sluice_brace_${bi}`, makeRoundedBox(gateW + 0.04 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5), matBronze);
        brace.position.set(0, by, 0);
        sluiceGateOffset.add(brace);
    }
    const rackH = L.lintelY - L.upperDeckY + 0.42 * S;
    for (const sgn of [-1, 1]) {
        const rx = sgn * (L.channelW * 0.30);
        const rack = makeMesh(`sluice_rack_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, rackH, 0.065 * S, 0.015 * S, 1, 2.5), matBronze);
        rack.position.set(rx, gateH * 0.5 + rackH * 0.5 - 0.14 * S, 0);
        sluiceGateOffset.add(rack);
    }

    // 5. Tiered Waterfall Curtains & Foam Crests (Responds to gateOpen flow)
    const flowScale = 0.42 + 0.58 * gateOpen;
    const dropSpecs = [
        { idx: 1, zStart: L.sluiceZ + 0.08 * S, yStart: L.upperDeckY + 0.24 * S, zEnd: L.tier1Z + 0.08 * S, yEnd: L.tier1Y + 0.03 * S, w: L.channelW * 0.86 * flowScale },
        { idx: 2, zStart: L.tier1Z + 0.32 * S, yStart: L.tier1Y + 0.03 * S, zEnd: L.tier2Z + 0.14 * S, yEnd: L.tier2Y + 0.03 * S, w: (L.channelW * 0.90) * flowScale },
        { idx: 3, zStart: L.tier2Z + 0.32 * S, yStart: L.tier2Y + 0.03 * S, zEnd: L.tier3Z + 0.14 * S, yEnd: L.tier3Y + 0.03 * S, w: (L.channelW * 0.94) * flowScale },
        { idx: 4, zStart: L.tier3Z + 0.30 * S, yStart: L.tier3Y + 0.03 * S, zEnd: L.poolZ - 0.34 * S, yEnd: L.poolWaterY - 0.04 * S, w: (L.channelW * 0.98) * flowScale }
    ];

    for (const ds of dropSpecs) {
        const dz = ds.zEnd - ds.zStart;
        const dy = ds.yEnd - ds.yStart;
        const curvePts = [
            [0, ds.yStart, ds.zStart],
            [0, ds.yStart + dy * 0.10, ds.zStart + dz * 0.36],
            [0, ds.yStart + dy * 0.38, ds.zStart + dz * 0.68],
            [0, ds.yStart + dy * 0.74, ds.zStart + dz * 0.90],
            [0, ds.yEnd, ds.zEnd]
        ];
        const halfW = ds.w * 0.5;
        const stationsCore = [
            { t: 0, profile: 'rect', scaleX: halfW * 0.92, scaleY: 0.032 * S },
            { t: 0.5, profile: 'rect', scaleX: halfW * 0.96, scaleY: 0.030 * S },
            { t: 1, profile: 'rect', scaleX: halfW * 1.02, scaleY: 0.036 * S }
        ];
        const stationsGlass = [
            { t: 0, profile: 'rect', scaleX: halfW * 0.96, scaleY: 0.052 * S },
            { t: 0.5, profile: 'rect', scaleX: halfW * 1.0, scaleY: 0.050 * S },
            { t: 1, profile: 'rect', scaleX: halfW * 1.06, scaleY: 0.056 * S }
        ];
        const coreGeo = makeLoftSurface(curvePts, stationsCore, { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const glassGeo = makeLoftSurface(curvePts, stationsGlass, { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const wfCore = makeMesh(`waterfall_core_${ds.idx}`, coreGeo, matWaterCore);
        const wfGlass = markNamedPart(makeMesh(`waterfall_sheet_${ds.idx}`, glassGeo, matWaterGlass, false));
        wfGlass.position.set(0, 0.012 * S, 0.014 * S);
        animGroup.add(wfCore, wfGlass);

        // Foam splash puffs at each tier landing
        const puffCount = 4;
        for (let p = 0; p < puffCount; p++) {
            const frac = (p / (puffCount - 1)) * 2 - 1;
            const rPuff = (0.11 + (p % 2) * 0.03) * S;
            const puff = makeMesh(`waterfall_foam_${ds.idx}_${p + 1}`, makeSmoothBlob(rPuff, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.0, seed: ds.idx * 17 + p }), matFoam, false);
            puff.position.set(frac * halfW * 0.78, ds.yEnd + 0.02 * S, ds.zEnd + 0.04 * S);
            animGroup.add(puff);
        }
    }

    // Horizontal water sheets resting on each cascade step
    for (const ts of tierSpecs) {
        const wSpan = (ts.w - 0.14 * S) * flowScale;
        const tWater = makeMesh(`tier_water_${ts.idx}`, makeRoundedBox(wSpan, 0.045 * S, ts.d - 0.08 * S, 0.018 * S, 1, 2.5), matWaterGlass, false);
        tWater.position.set(0, ts.yTop + 0.022 * S, ts.zMid);
        animGroup.add(tWater);
    }

    // 6. Hero Asymmetric Accents: Side Bronze Winch (+X) & Stone Lantern + Amphora (-X)
    if (hasWinchAndLantern) {
        // Left (+X) Bronze Winch Gearbox & Articulated Rotary Handwheel
        const winchX = L.channelW * 0.5 + 0.56 * S;
        const winchY = L.lintelY - 0.04 * S;
        const gearbox = markNamedPart(makeMesh('winch_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matBronze));
        gearbox.position.set(winchX, winchY, L.sluiceZ);
        animGroup.add(gearbox);

        makeStrutBetween('winch_axle_shaft', [L.channelW * 0.5 + 0.24 * S, winchY, L.sluiceZ], [winchX + 0.26 * S, winchY, L.sluiceZ], 0.045 * S, matBronze, { parent: animGroup, embed: 0.03 * S });

        const winchWheelPivot = mountPivotAtLocal('winch_wheel_pivot', animGroup, [winchX + 0.24 * S, winchY, L.sluiceZ], {
            role: 'winch_handwheel',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        });
        const rWheel = 0.34 * S;
        const wheelRimPts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            wheelRimPts.push([0, Math.cos(a) * rWheel, Math.sin(a) * rWheel]);
        }
        const wheelRim = makeMesh('winch_wheel_rim', makeTaperedTube(wheelRimPts, 0.032 * S, 18, 8, { closed: true }), matBronze);
        const wheelHub = makeMesh('winch_wheel_hub', makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBronze);
        winchWheelPivot.add(wheelRim, wheelHub);
        for (let sp = 0; sp < 4; sp++) {
            const a = (sp / 4) * Math.PI * 2;
            makeStrutBetween(`winch_spoke_${sp + 1}`, [0, 0, 0], [0, Math.cos(a) * rWheel, Math.sin(a) * rWheel], 0.022 * S, matBronze, { parent: winchWheelPivot, embed: 0.02 * S });
        }
        const crankHandle = makeMesh('winch_crank_handle', makeRoundedBox(0.18 * S, 0.065 * S, 0.065 * S, 0.02 * S, 1, 2.5), matTimber);
        crankHandle.position.set(0.10 * S, rWheel, 0);
        winchWheelPivot.add(crankHandle);

        // Right (-X) Stepped Stone Lantern Pedestal & Glowing Brazier (Clamped inside Plinth)
        const lanX = -(L.poolW * 0.5 + 0.30 * S);
        const lanZ = L.tier3Z + 0.28 * S;
        const lanPed = markNamedPart(makeMesh('lantern_pedestal', makeRoundedBox(0.46 * S, 0.68 * S, 0.46 * S, 0.05 * S, 2, 2.45, 0.88), matStone));
        lanPed.position.set(lanX, L.plinthH + 0.32 * S, lanZ);
        const lanBase = makeMesh('lantern_tray', makeRoundedBox(0.54 * S, 0.10 * S, 0.54 * S, 0.03 * S, 2, 2.4), matBronze);
        lanBase.position.set(lanX, L.plinthH + 0.68 * S, lanZ);
        const lanFlame = markNamedPart(makeMesh('lantern_glow_core', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9 }), matGlow, false));
        lanFlame.position.set(lanX, L.plinthH + 0.88 * S, lanZ);
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.18 * S, 0.14 * S], [0.05 * S, 0.22 * S], [0, 0.24 * S]], 8), matBronze);
        lanCap.position.set(lanX, L.plinthH + 1.06 * S, lanZ);
        animGroup.add(lanPed, lanBase, lanFlame, lanCap);
        for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            makeStrutBetween(`lantern_strut_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                [lanX + cx * 0.18 * S, L.plinthH + 0.70 * S, lanZ + cz * 0.18 * S],
                [lanX + cx * 0.18 * S, L.plinthH + 1.08 * S, lanZ + cz * 0.18 * S],
                0.018 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        }

        // Terracotta Amphora resting beside the lantern pedestal
        const amphGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.16 * S], [0.19 * S, 0.34 * S],
            [0.09 * S, 0.48 * S], [0.12 * S, 0.56 * S], [0.08 * S, 0.56 * S], [0, 0.48 * S]
        ], 12);
        const amphora = makeMesh('terracotta_amphora', amphGeo, matTrim);
        amphora.position.set(lanX + 0.12 * S, L.plinthH - 0.01 * S, lanZ + 0.54 * S);
        amphora.rotation.set(0.04, 0.4, -0.05);
        animGroup.add(amphora);
    }

    // 7. Grounded Mossy Boulders & Vinyl Cloud-Puff Foliage Clumps (Clamped inside Plinth)
    const maxPropX = L.plinthW * 0.5 - 0.38 * S;
    const boulderPlacements = [
        [1, Math.min(L.tier2W * 0.5 + 0.46 * S, maxPropX), L.tier2Z + 0.18 * S, 0.34 * S],
        [2, Math.min(L.poolW * 0.5 + 0.24 * S, maxPropX), L.poolZ - 0.24 * S, 0.28 * S],
        [3, -Math.min(L.tier1W * 0.5 + 0.54 * S, maxPropX), L.tier1Z + 0.08 * S, 0.36 * S]
    ];
    for (const [bi, bx, bz, rB] of boulderPlacements) {
        const rock = makeMesh(`moss_boulder_${bi}`, makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1, seed: bi * 31 }), matStoneDark);
        rock.position.set(bx, L.plinthH + rB * 0.42, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        const mossCap = makeMesh(`moss_puff_${bi}`, makeSmoothBlob(rB * 0.78, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.12, seed: bi * 53 }), matMoss);
        mossCap.position.set(bx, L.plinthH + rB * 0.82, bz);
        animGroup.add(rock, mossCap);
    }

    // Subtle glowing arch water sconce under the main Roman arch (localized night accent)
    const archSconce = makeMesh('arch_water_sconce', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.8, scaleZ: 0.8 }), matGlow, false);
    archSconce.position.set(0, L.plinthH + springY + rArch - 0.12 * S, L.rearZ + L.rearD * 0.36);
    animGroup.add(archSconce);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.lintelTopY + 0.14 * S, L.sluiceZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('water_inlet', animGroup, [0, L.upperWaterY, L.rearZ - L.rearD * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('splash_fx', animGroup, [0, L.poolWaterY + 0.04 * S, L.poolZ], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_aqueduct_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([archBridge, sluiceLintel], { name: 'col_aqueduct_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sluiceGateOffset, { name: 'col_sluice_gate', type: 'box', parentNode: sluiceGateOffset, layer: 'mechanism' });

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