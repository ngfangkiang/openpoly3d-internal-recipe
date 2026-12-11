// Asset: isometric_pond_tile | Pack: water_river | OpenPoly3D V1.0 Recipe
// Isometric 2m square modular pond diorama tile with concave basin, animated caustics, koi, lily pads, stone lantern & optional pier.

export const meta = {
    id: 'isometric_pond_tile',
    name: 'Isometric Pond Tile',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_floor_channel', 'isometric_tile'],
    sceneTags: ['isometric', 'pond', 'tile', 'water', 'river', 'lilypad', 'diorama', 'cozy', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_spring', options: ['meadow_spring', 'autumn_koi', 'moonlit_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankHeight: { type: 'number', group: 'proportion', default: 0.12, min: 0.06, max: 0.18, step: 0.03 },
        lilyPadCount: { type: 'number', group: 'structure', default: 4, min: 1, max: 6, step: 1 },
        hasWoodenDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Spring Pond', values: { colorway: 'meadow_spring', accentColor: '', bankHeight: 0.12, lilyPadCount: 4, hasWoodenDock: true, nightMode: false } },
        compact_min: { label: 'Low Minimal Basin', values: { colorway: 'meadow_spring', accentColor: '', bankHeight: 0.06, lilyPadCount: 1, hasWoodenDock: false, nightMode: false } },
        grand_max: { label: 'Autumn Koi Garden', values: { colorway: 'autumn_koi', accentColor: '', bankHeight: 0.18, lilyPadCount: 6, hasWoodenDock: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Lantern Pond', values: { colorway: 'moonlit_lotus', accentColor: '#FF9E2C', bankHeight: 0.12, lilyPadCount: 5, hasWoodenDock: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Autumn Shore', values: { colorway: 'autumn_koi', accentColor: '#FF3B6B', bankHeight: 0.15, lilyPadCount: 3, hasWoodenDock: false, nightMode: false } }
    },
    relatedAssets: ['isometric_river_straight_tile', 'isometric_stone_bridge_tile', 'isometric_waterfall_cliff_tile', 'isometric_meadow_path_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeVfxAlphaGradient, makeCanvasDecal,
        mountSurfaceDecal, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_spring', 'autumn_koi', 'moonlit_lotus'], 'meadow_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankHeight = clamp(options.bankHeight, 0.06, 0.18, 0.12);
    const lilyPadCount = clampInt(options.lilyPadCount, 1, 6, 4);
    const hasWoodenDock = options.hasWoodenDock !== undefined ? Boolean(options.hasWoodenDock) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankHeight, lilyPadCount, hasWoodenDock, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_spring: {
            bedrock: '#4D5560', soil: '#7A593E', bed: '#BFA57A', turf: '#56A846',
            rock: '#7E8794', wood: '#9C6B3F', woodDark: '#6E4726', foliage: '#3B8C5A',
            petal: '#FF8A9E', koi: '#F26430', water: '#38B6CC', caustics: '#B8F3FF',
            metal: '#D4A24C', glow: '#FF9E2C'
        },
        autumn_koi: {
            bedrock: '#48454D', soil: '#6D4B34', bed: '#B39368', turf: '#B68438',
            rock: '#757A84', wood: '#8B5A32', woodDark: '#5A381E', foliage: '#5D8742',
            petal: '#FFF6E5', koi: '#E84A27', water: '#2F9CAE', caustics: '#AEE8F0',
            metal: '#C89646', glow: '#FF9E2C'
        },
        moonlit_lotus: {
            bedrock: '#343C4A', soil: '#4B4453', bed: '#647182', turf: '#3A7D5C',
            rock: '#636E7E', wood: '#6E503B', woodDark: '#473326', foliage: '#2E6F52',
            petal: '#FF5C8A', koi: '#F4A261', water: '#247BA0', caustics: '#7CE8FF',
            metal: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bedrockH: 0.22,
        basinH: 0.20,
        bedY: -0.22,
        waterTopY: -0.018,
        waterH: 0.16,
        bankW: 0.28,
        bankH: bankHeight,
        innerSpan: 1.44,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-0.42, L.bankH];
    const matBedrock = makeMat('mat_pond_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matSoil = makeMat('mat_pond_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matBed = makeMat('mat_pond_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.88, metalness: 0.02
    });
    const matTurf = makeMat('mat_pond_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoYRange: [0, L.bankH + 0.06]
    });
    const matRock = makeMat('mat_pond_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04
    });
    const matWood = makeMat('mat_pond_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_pond_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matFoliage = makeMat('mat_pond_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matPetal = makeMat('mat_pond_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.44, metalness: 0.02
    });
    const matKoi = makeMat('mat_pond_koi', 'organic_skin', {
        color: pal.koi, roughness: 0.36, metalness: 0.04
    });
    const matMetal = makeMat('mat_pond_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, transparentLayer: 'inner'
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 14, colorRamp: [pal.water, pal.caustics, '#FFFFFF']
    });
    const matCaustics = makeMat('mat_pond_caustics', 'glass_clear', {
        color: pal.caustics, map: causticsTex, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, transparentLayer: 'outer'
    });
    registerMaterialEffect(matCaustics, { scrollUV: [0.028, 0.019] });

    const matGlow = makeMat('mat_pond_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pond_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        for (let r = -1; r <= 1; r++) {
            const wy = cy + r * 26;
            ctx.beginPath();
            ctx.moveTo(cx - 56, wy);
            ctx.quadraticCurveTo(cx - 28, wy - 18, cx, wy);
            ctx.quadraticCurveTo(cx + 28, wy + 18, cx + 56, wy);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pond_bedrock) matByName.mat_pond_bedrock.color.set(p.bedrock);
        if (matByName.mat_pond_soil) matByName.mat_pond_soil.color.set(p.soil);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.bed);
        if (matByName.mat_pond_turf) matByName.mat_pond_turf.color.set(p.turf);
        if (matByName.mat_pond_rock) matByName.mat_pond_rock.color.set(p.rock);
        if (matByName.mat_pond_wood) matByName.mat_pond_wood.color.set(p.wood);
        if (matByName.mat_pond_wood_dark) matByName.mat_pond_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pond_foliage) matByName.mat_pond_foliage.color.set(p.foliage);
        if (matByName.mat_pond_petal) matByName.mat_pond_petal.color.set(p.petal);
        if (matByName.mat_pond_koi) matByName.mat_pond_koi.color.set(p.koi);
        if (matByName.mat_pond_metal) matByName.mat_pond_metal.color.set(p.metal);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_caustics) matByName.mat_pond_caustics.color.set(p.caustics);
        if (matByName.mat_pond_glow) {
            matByName.mat_pond_glow.color.set(g);
            setDayEmissive(matByName.mat_pond_glow, g, 0.35);
            setNightEmissive(matByName.mat_pond_glow, g, 1.55);
        }
    });

    // 1. Primary Dual-Strata Isometric Base (exact 2.000m x 2.000m locked mating faces)
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('pond_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedY - L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const bedFloorGeo = makeRoundedBox(L.innerSpan + 0.04, 0.04, L.innerSpan + 0.04, 0.008, 1, 2.4);
    const bedFloorMesh = markNamedPart(makeMesh('pond_basin_floor', bedFloorGeo, matBed));
    bedFloorMesh.position.set(0, L.bedY + 0.012, 0);
    animGroup.add(bedFloorMesh);
    bedFloorGeo.dispose();

    // 4 flush earthen basin walls (zero overlap, exact 2.000m outer footprint)
    const nsSoilGeo = makeRoundedBox(L.tileW, L.basinH, L.bankW, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const ewSoilGeo = makeRoundedBox(L.bankW, L.basinH, L.innerSpan, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const nsWall = markNamedPart(makeMesh(`pond_soil_bank_${sgn > 0 ? 's' : 'n'}`, nsSoilGeo, matSoil));
        nsWall.position.set(0, -L.basinH * 0.5, sgn * (L.tileD * 0.5 - L.bankW * 0.5));
        animGroup.add(nsWall);

        const ewWall = markNamedPart(makeMesh(`pond_soil_bank_${sgn > 0 ? 'e' : 'w'}`, ewSoilGeo, matSoil));
        ewWall.position.set(sgn * (L.tileW * 0.5 - L.bankW * 0.5), -L.basinH * 0.5, 0);
        animGroup.add(ewWall);
    }
    nsSoilGeo.dispose();
    ewSoilGeo.dispose();

    // 2. Sculpted Turf Bank Rim & Organic Corner Mounds (inset <= 0.992m to prevent inter-tile Z-fighting)
    const nsTurfGeo = makeRoundedBox(L.tileW - 0.016, L.bankH + 0.016, L.bankW - 0.008, 0.022, 2, L.smoothness);
    const ewTurfGeo = makeRoundedBox(L.bankW - 0.008, L.bankH + 0.016, L.innerSpan - 0.016, 0.022, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const nsTurf = markNamedPart(makeMesh(`pond_turf_rim_${sgn > 0 ? 's' : 'n'}`, nsTurfGeo, matTurf));
        nsTurf.position.set(0, L.bankH * 0.5 - 0.008, sgn * (L.tileD * 0.5 - L.bankW * 0.5 - 0.004));
        animGroup.add(nsTurf);

        const ewTurf = markNamedPart(makeMesh(`pond_turf_rim_${sgn > 0 ? 'e' : 'w'}`, ewTurfGeo, matTurf));
        ewTurf.position.set(sgn * (L.tileW * 0.5 - L.bankW * 0.5 - 0.004), L.bankH * 0.5 - 0.008, 0);
        animGroup.add(ewTurf);
    }
    nsTurfGeo.dispose();
    ewTurfGeo.dispose();

    const cornerGeo = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.05, seed: 21 });
    const cornerCoords = [[-0.72, -0.72], [0.72, -0.72], [-0.72, 0.72], [0.72, 0.72]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [cx, cz] = cornerCoords[i];
        const mound = makeMesh(`pond_corner_mound_${i + 1}`, cornerGeo, matTurf);
        mound.position.set(cx, L.bankH * 0.62, cz);
        mound.rotation.y = i * 1.45;
        animGroup.add(mound);
    }
    cornerGeo.dispose();

    // 3. Recessed Water Volume + Animated Caustics Layer
    const waterGeo = makeRoundedBox(L.innerSpan + 0.08, L.waterH, L.innerSpan + 0.08, 0.006, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterTopY - L.waterH * 0.5, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const causticsGeo = makeRoundedBox(L.innerSpan + 0.04, 0.006, L.innerSpan + 0.04, 0.002, 1, 2.4);
    const causticsMesh = makeMesh('pond_water_caustics', causticsGeo, matCaustics, false);
    causticsMesh.position.set(0, L.waterTopY + 0.005, 0);
    animGroup.add(causticsMesh);
    causticsGeo.dispose();

    // 4. Underwater Riverbed Pebbles & Stylized Koi Fish
    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const pebblePos = [[-0.42, -0.36], [0.38, -0.44], [-0.14, 0.42], [0.46, 0.34], [0.06, -0.18], [-0.48, 0.14]];
    for (let i = 0; i < pebblePos.length; i++) {
        const [px, pz] = pebblePos[i];
        const peb = makeMesh(`pond_bed_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, L.bedY + 0.036, pz);
        peb.scale.set(1.25, 0.48, 0.92);
        peb.rotation.y = (i + 1) * 1.1;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const koiBodyGeo = makeLatheProfile([
        [0, -0.11], [0.016, -0.08], [0.038, -0.02], [0.044, 0.04], [0.028, 0.09], [0, 0.115]
    ], 10, [0.75, 1.0, 1.0]);
    const koiTailGeo = makeBeveledExtrude([[0, 0], [-0.045, -0.06], [0, -0.035], [0.045, -0.06]], 0.012, 0.003, { axis: 'z' });
    const koiSpecs = [
        { x: 0.16, z: 0.14, y: -0.095, yaw: 0.85, s: 1.0 },
        { x: -0.22, z: -0.28, y: -0.115, yaw: -2.15, s: 0.82 }
    ];
    for (let i = 0; i < koiSpecs.length; i++) {
        const ks = koiSpecs[i];
        const koiBody = makeMesh(`pond_koi_body_${i + 1}`, koiBodyGeo, i === 0 ? matKoi : matPetal, false);
        koiBody.position.set(ks.x, ks.y, ks.z);
        koiBody.rotation.set(Math.PI * 0.5, 0, ks.yaw);
        koiBody.scale.setScalar(ks.s);
        koiBody.userData.allowFloat = true;
        animGroup.add(koiBody);

        const koiTail = makeMesh(`pond_koi_tail_${i + 1}`, koiTailGeo, matPetal, false);
        koiTail.position.set(ks.x + Math.sin(ks.yaw) * 0.105 * ks.s, ks.y, ks.z - Math.cos(ks.yaw) * 0.105 * ks.s);
        koiTail.rotation.set(0, -ks.yaw, 0);
        koiTail.scale.setScalar(ks.s);
        koiTail.userData.allowFloat = true;
        animGroup.add(koiTail);
    }
    koiBodyGeo.dispose();
    koiTailGeo.dispose();

    // 5. Floating Lily Pads & Lotus Blossoms (structure knob: lilyPadCount)
    const makeLilyPts = (rPad) => {
        const pts = [[0, 0]];
        const steps = 11;
        for (let i = 0; i <= steps; i++) {
            const ang = 0.28 + (i / steps) * (Math.PI * 2 - 0.56);
            pts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
        }
        return pts;
    };
    const padSlots = [
        { x: 0.34, z: 0.28, r: 0.165, yaw: 0.6, lotus: true },
        { x: -0.36, z: -0.34, r: 0.155, yaw: 2.3, lotus: true },
        { x: 0.08, z: -0.44, r: 0.135, yaw: -1.1, lotus: false },
        { x: 0.44, z: -0.06, r: 0.125, yaw: 1.8, lotus: false },
        { x: -0.06, z: 0.44, r: 0.145, yaw: -2.4, lotus: true },
        { x: -0.46, z: -0.02, r: 0.120, yaw: 0.2, lotus: false }
    ];
    const lotusCoreGeo = makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.06 });
    const lotusPetalGeo = makeLatheProfile([
        [0, 0], [0.048, 0.016], [0.062, 0.042], [0.036, 0.064], [0, 0.052]
    ], 8);
    for (let i = 0; i < lilyPadCount; i++) {
        const ps = padSlots[i];
        const padGeo = makeBeveledExtrude(makeLilyPts(ps.r), 0.018, 0.005, { axis: 'y', bevelSegments: 1 });
        const padMesh = markNamedPart(makeMesh(`pond_lily_pad_${i + 1}`, padGeo, matFoliage));
        padMesh.position.set(ps.x, L.waterTopY + 0.006, ps.z);
        padMesh.rotation.y = ps.yaw;
        animGroup.add(padMesh);
        padGeo.dispose();

        if (ps.lotus) {
            const lotus = makeMesh(`pond_lotus_flower_${i + 1}`, lotusPetalGeo, matPetal);
            lotus.position.set(ps.x, L.waterTopY + 0.012, ps.z);
            lotus.rotation.y = ps.yaw * 1.3;
            const core = makeMesh(`pond_lotus_core_${i + 1}`, lotusCoreGeo, matGlow, false);
            core.position.set(ps.x, L.waterTopY + 0.056, ps.z);
            animGroup.add(lotus, core);
        }
    }
    lotusCoreGeo.dispose();
    lotusPetalGeo.dispose();

    // 6. Shoreline Boulders, Cattail Reeds & Sedge Clumps
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.15, 0)));
    const boulderSpecs = [
        [-0.78, -0.58, 1.15, 0.72, 0.95, 0.4],
        [-0.62, -0.78, 0.85, 0.58, 0.82, 1.7],
        [0.78, 0.62, 1.10, 0.68, 0.92, -0.8],
        [0.64, 0.80, 0.76, 0.52, 0.74, 2.1],
        [0.82, -0.18, 0.72, 0.50, 0.88, 0.9]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, bz, sx, sy, sz, ry] = boulderSpecs[i];
        const bMesh = makeMesh(`pond_shore_boulder_${i + 1}`, boulderGeo, i % 3 === 0 ? matBedrock : matRock);
        bMesh.position.set(bx, L.bankH + 0.02, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [0.018, 0.015], [0.020, 0.075], [0.014, 0.105], [0, 0.118]
    ], 8);
    const reedSpots = [[-0.82, -0.12], [-0.76, -0.24], [0.78, 0.24], [0.84, 0.12]];
    for (let i = 0; i < reedSpots.length; i++) {
        const [rx, rz] = reedSpots[i];
        const hReed = 0.34 + (i % 2) * 0.09;
        const leanX = (i < 2 ? 0.05 : -0.05) + (rand() - 0.5) * 0.02;
        const stalkGeo = makeTaperedTube(
            [[0, -0.02, 0], [leanX * 0.5, hReed * 0.55, 0.01], [leanX, hReed, 0.02]],
            [0.011, 0.009, 0.006], 8, 6
        );
        const stalk = makeMesh(`pond_reed_stalk_${i + 1}`, stalkGeo, matFoliage);
        stalk.position.set(rx, L.bankH, rz);
        animGroup.add(stalk);
        stalkGeo.dispose();

        const head = makeMesh(`pond_cattail_head_${i + 1}`, cattailHeadGeo, matWoodDark);
        head.position.set(rx + leanX * 0.85, L.bankH + hReed - 0.11, rz + 0.018);
        head.rotation.z = -leanX * 1.4;
        animGroup.add(head);
    }
    cattailHeadGeo.dispose();

    const clumpSpots = [[-0.78, -0.34], [0.76, 0.36], [0.28, -0.82]];
    for (let i = 0; i < clumpSpots.length; i++) {
        const [gx, gz] = clumpSpots[i];
        const clump = makeGroundFoliageClump(`pond_grass_tuft_${i + 1}`, matFoliage, {
            blades: 5, width: 0.036, height: 0.16, tiltDeg: 28
        });
        clump.position.set(gx, L.bankH - 0.015, gz);
        clump.rotation.y = i * 1.9;
        animGroup.add(clump);
    }

    // 7. Miniature Stone Garden Lantern (Asymmetric Corner Anchor at +X / -Z)
    const lanX = 0.74;
    const lanZ = -0.74;
    const lanBaseY = L.bankH - 0.01;
    const lanPlinth = markNamedPart(makeMesh('pond_lantern_plinth', makeRoundedBox(0.24, 0.06, 0.24, 0.012, 1, 2.5), matRock));
    lanPlinth.position.set(lanX, lanBaseY + 0.03, lanZ);
    const lanPost = makeMesh('pond_lantern_post', makeRoundedBox(0.11, 0.18, 0.11, 0.012, 1, 2.5), matRock);
    lanPost.position.set(lanX, lanBaseY + 0.14, lanZ);
    const lanShelf = makeMesh('pond_lantern_shelf', makeRoundedBox(0.22, 0.045, 0.22, 0.010, 1, 2.5), matRock);
    lanShelf.position.set(lanX, lanBaseY + 0.245, lanZ);
    const lanCore = markNamedPart(makeMesh('pond_lantern_core', makeRoundedBox(0.11, 0.12, 0.11, 0.012, 1, 2.4), matGlow, false));
    lanCore.position.set(lanX, lanBaseY + 0.32, lanZ);
    const lanCapGeo = makeLatheProfile([
        [0, 0], [0.185, 0.015], [0.16, 0.048], [0.065, 0.095], [0.032, 0.115], [0.036, 0.142], [0, 0.155]
    ], 4);
    const lanCap = markNamedPart(makeMesh('pond_lantern_cap', bakeConvexEdgeHighlight(makeFaceted(lanCapGeo)), matRock));
    lanCap.position.set(lanX, lanBaseY + 0.375, lanZ);
    lanCap.rotation.y = Math.PI * 0.25;
    animGroup.add(lanPlinth, lanPost, lanShelf, lanCore, lanCap);
    lanCapGeo.dispose();

    // 8. Optional Cozy Wooden Stepping Pier (structure knob: hasWoodenDock, at -X / +Z corner)
    if (hasWoodenDock) {
        const dockY = L.bankH + 0.035;
        const postGeo = new THREE.CylinderGeometry(0.034, 0.040, dockY - L.bedY + 0.11, 8);
        const capRingGeo = new THREE.CylinderGeometry(0.039, 0.039, 0.022, 8);
        const postCoords = [[-0.30, 0.30], [-0.30, 0.72]];
        for (let i = 0; i < postCoords.length; i++) {
            const [px, pz] = postCoords[i];
            const post = markNamedPart(makeMesh(`pond_dock_piling_${i + 1}`, postGeo, matWoodDark));
            post.position.set(px, (dockY + 0.09 + L.bedY) * 0.5, pz);
            const cap = makeMesh(`pond_dock_cap_${i + 1}`, capRingGeo, matMetal);
            cap.position.set(px, dockY + 0.085, pz);
            animGroup.add(post, cap);
        }
        postGeo.dispose();
        capRingGeo.dispose();

        const stringerGeo = makeRoundedBox(0.62, 0.044, 0.052, 0.008, 1, 2.5);
        for (const [si, sz] of [[1, 0.34], [2, 0.68]]) {
            const str = makeMesh(`pond_dock_stringer_${si}`, stringerGeo, matWoodDark);
            str.position.set(-0.56, dockY - 0.024, sz);
            animGroup.add(str);
        }
        stringerGeo.dispose();

        const plankGeo = makeRoundedBox(0.125, 0.032, 0.50, 0.008, 2, 2.5);
        let frontPlank = null;
        for (let i = 0; i < 4; i++) {
            const plank = markNamedPart(makeMesh(`pond_dock_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
            plank.position.set(-0.78 + i * 0.145, dockY + 0.006, 0.51);
            plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.02, (rand() - 0.5) * 0.02);
            animGroup.add(plank);
            if (i === 3) frontPlank = plank;
        }
        plankGeo.dispose();

        if (frontPlank) {
            mountSurfaceDecal('pond_dock_crest', frontPlank, matCrestDecal, [0.10, 0.10], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // 9. Standard 2m Modular Snap Sockets & Terrain Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_tile'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_tile'] });
    addSocket('tile_center', animGroup, [0, L.waterTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_isometric_pond_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}