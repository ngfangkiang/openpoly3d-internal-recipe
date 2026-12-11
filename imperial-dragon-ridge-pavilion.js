// Asset: imperial_dragon_ridge_pavilion | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Imperial courtyard pavilion with sweeping double-eave flared roofs, gilded Chiwen dragon-ridge finials, and asymmetric courtyard bonsai & bronze censer.

export const meta = {
    id: 'imperial_dragon_ridge_pavilion',
    name: 'Imperial Dragon-Ridge Courtyard Pavilion',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pavilion', 'imperial', 'ancient_china', 'courtyard', 'dragon_ridge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'jade_palace', 'vermilion_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofTiers: { type: 'select', group: 'structure', default: 'double_eave', options: ['double_eave', 'single_eave'] },
        hasCourtyardAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Gold Pavilion',
            values: { colorway: 'imperial_gold', accentColor: '', footprintWidth: 4.6, roofTiers: 'double_eave', hasCourtyardAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Garden Tea Pavilion',
            values: { colorway: 'jade_palace', accentColor: '', footprintWidth: 4.0, roofTiers: 'single_eave', hasCourtyardAccents: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Forbidden Hall',
            values: { colorway: 'imperial_gold', accentColor: '', footprintWidth: 5.2, roofTiers: 'double_eave', hasCourtyardAccents: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Festival Night',
            values: { colorway: 'vermilion_night', accentColor: '#FF9E2C', footprintWidth: 4.6, roofTiers: 'double_eave', hasCourtyardAccents: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Jade Single-Eave Court',
            values: { colorway: 'jade_palace', accentColor: '#FFB833', footprintWidth: 4.9, roofTiers: 'single_eave', hasCourtyardAccents: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['imperial_stone_guardian_lion', 'carved_jade_incense_censer', 'lacquered_courtyard_lantern', 'ancient_china_moon_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'jade_palace', 'vermilion_night'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofTiers = pick(options.roofTiers, ['double_eave', 'single_eave'], 'double_eave');
    const hasCourtyardAccents = options.hasCourtyardAccents !== undefined ? Boolean(options.hasCourtyardAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofTiers, hasCourtyardAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_gold: { roof: '#C89228', lacquer: '#A82824', timber: '#5B3420', marble: '#E6E0D4', plaster: '#F3E9D8', gold: '#DFB14B', foliage: '#2E6F40', glow: '#FF9E2C' },
        jade_palace: { roof: '#2E7D67', lacquer: '#9E2A28', timber: '#4E3322', marble: '#E4E6E0', plaster: '#EFECE2', gold: '#D8AC4A', foliage: '#3B8448', glow: '#FFB842' },
        vermilion_night: { roof: '#34495E', lacquer: '#B82B26', timber: '#48281B', marble: '#D8D4CC', plaster: '#ECE2D2', gold: '#E5B852', foliage: '#265E38', glow: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isDoubleEave = roofTiers === 'double_eave';

    const L = strictLayout({
        S,
        isDoubleEave,
        hasCourtyardAccents,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH1: 0.22 * S,
        plinthD: 5.35 * S,
        daisW: (footprintWidth + 0.76) * S,
        plinthH2: 0.24 * S,
        daisD: 4.55 * S,
        deckY: 0.44 * S,
        coreW: (footprintWidth - 0.82) * S,
        coreH: 2.32 * S,
        coreD: 2.75 * S,
        colX: (footprintWidth * 0.46) * S,
        colZ: 1.72 * S,
        rColumn: 0.115 * S,
        roofW: (footprintWidth + 1.28) * S,
        roofD: 4.82 * S,
        pitchH: 1.28 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.14, roleProfile.roofSag || 0.14) * S,
        upperW: (footprintWidth - 1.58) * S,
        upperH: 0.96 * S,
        upperD: 1.98 * S,
        upperRoofW: (footprintWidth + 0.26) * S,
        upperRoofD: 3.38 * S,
        upperPitchH: 1.16 * S,
        upperRoofSag: 0.16 * S
    });

    const matMarble = makeMat('mat_pavilion_marble', 'stone_mineral', { color: pal.marble, roughness: 0.86, metalness: 0.02 });
    const matPlaster = makeMat('mat_pavilion_plaster', 'secondary_trim', { color: pal.plaster, roughness: 0.88, metalness: 0.02 });
    const matLacquer = makeMat('mat_pavilion_lacquer', 'wood_natural', { color: pal.lacquer, roughness: 0.42, metalness: 0.04, microKind: 'wood' });
    const matTimber = makeMat('mat_pavilion_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_pavilion_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_pavilion_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBronze = makeMat('mat_pavilion_bronze', 'metal_hardware', { color: '#4B4A3F', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_pavilion_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_pavilion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLintelDecal = makeCanvasDecal('mat_pavilion_lintel_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.lacquer;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 78px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRAGON COURT', w * 0.5, h * 0.52, w - 90);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24 });

    const matWadangDecal = makeCanvasDecal('mat_pavilion_wadang_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.timber, primaryColor: pal.gold, accentColor: pal.lacquer });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavilion_roof) matByName.mat_pavilion_roof.color.set(p.roof);
        if (matByName.mat_pavilion_lacquer) matByName.mat_pavilion_lacquer.color.set(p.lacquer);
        if (matByName.mat_pavilion_timber) matByName.mat_pavilion_timber.color.set(p.timber);
        if (matByName.mat_pavilion_marble) matByName.mat_pavilion_marble.color.set(p.marble);
        if (matByName.mat_pavilion_plaster) matByName.mat_pavilion_plaster.color.set(p.plaster);
        if (matByName.mat_pavilion_gold) matByName.mat_pavilion_gold.color.set(p.gold);
        if (matByName.mat_pavilion_foliage) matByName.mat_pavilion_foliage.color.set(p.foliage);
        if (matByName.mat_pavilion_glow) {
            matByName.mat_pavilion_glow.color.set(g);
            setDayEmissive(matByName.mat_pavilion_glow, g, 0.22);
            setNightEmissive(matByName.mat_pavilion_glow, g, 1.45);
        }
    });

    // 1. Two-Tiered Sumeru Marble Plinth & Stepped Courtyard Approaches
    const plinthBase = markNamedPart(makeMesh('pavilion_plinth_base', makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.06 * S, 2, 2.45), matMarble));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh('pavilion_plinth_dais', makeRoundedBox(L.daisW, L.plinthH2, L.daisD, 0.05 * S, 2, 2.45), matMarble));
    plinthDais.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthDais);

    const daisWaistBand = makeMesh('pavilion_dais_trim', makeRoundedBox(L.daisW + 0.08 * S, 0.06 * S, L.daisD + 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    daisWaistBand.position.set(0, L.deckY - 0.03 * S, 0);
    animGroup.add(daisWaistBand);

    // Front (+Z) 3-step imperial staircase clamped strictly inside plinthBase
    const stairStartZ = L.daisD * 0.5 - 0.02 * S;
    const stepH = (L.deckY - L.plinthH1) / 3;
    const stepD = 0.13 * S;
    for (let i = 0; i < 3; i++) {
        const curH = (3 - i) * stepH + 0.015 * S;
        const stepMesh = makeMesh(`pavilion_front_step_${i + 1}`, makeRoundedBox((1.38 + i * 0.06) * S, curH, stepD, 0.018 * S, 1, 2.5), matMarble);
        stepMesh.position.set(0, L.plinthH1 + curH * 0.5 - 0.015 * S, stairStartZ + (i + 0.5) * stepD);
        animGroup.add(stepMesh);
    }
    const danbiRamp = makeMesh('pavilion_dragon_ramp', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.055 * S, stepD * 3.1, 0.014 * S, 1, 2.5)), matGold);
    danbiRamp.position.set(0, L.plinthH1 + (L.deckY - L.plinthH1) * 0.52, stairStartZ + stepD * 1.5);
    danbiRamp.rotation.x = Math.atan2(L.deckY - L.plinthH1, stepD * 3);
    animGroup.add(danbiRamp);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`pavilion_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, L.deckY - L.plinthH1 + 0.06 * S, stepD * 3.05, 0.02 * S, 1, 2.5), matMarble);
        cheek.position.set(sgn * 0.78 * S, L.plinthH1 + (L.deckY - L.plinthH1) * 0.5 + 0.02 * S, stairStartZ + stepD * 1.48);
        animGroup.add(cheek);
    }

    // Back (-Z) garden step for back_34 richness
    const backStep = makeMesh('pavilion_back_step', makeRoundedBox(1.18 * S, (L.deckY - L.plinthH1) * 0.62, 0.30 * S, 0.02 * S, 1, 2.5), matMarble);
    backStep.position.set(0, L.plinthH1 + (L.deckY - L.plinthH1) * 0.30, -(L.daisD * 0.5 + 0.13 * S));
    animGroup.add(backStep);

    // 2. Carved Marble Balustrade (Posts + Top/Bottom Rails + Vertical Balusters)
    const railX = L.daisW * 0.5 - 0.13 * S;
    const railZ = L.daisD * 0.5 - 0.13 * S;
    const balH = 0.44 * S;
    const lotusFinialGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.062 * S, 0.03 * S], [0.044 * S, 0.065 * S],
        [0.066 * S, 0.11 * S], [0.038 * S, 0.165 * S], [0, 0.20 * S]
    ], 10);
    const newelShaftGeo = makeRoundedBox(0.11 * S, balH, 0.11 * S, 0.018 * S, 1, 2.5);
    const postCoords = [
        [-railX, railZ], [railX, railZ], [-railX, -railZ], [railX, -railZ],
        [-0.84 * S, railZ], [0.84 * S, railZ], [-0.66 * S, -railZ], [0.66 * S, -railZ],
        [-railX, 0], [railX, 0]
    ];
    for (let i = 0; i < postCoords.length; i++) {
        const [px, pz] = postCoords[i];
        const post = makeMesh(`balustrade_post_${i + 1}`, newelShaftGeo, matMarble);
        post.position.set(px, L.deckY + balH * 0.5 - 0.015 * S, pz);
        const cap = makeMesh(`balustrade_lotus_${i + 1}`, lotusFinialGeo, matMarble);
        cap.position.set(px, L.deckY + balH - 0.02 * S, pz);
        animGroup.add(post, cap);
    }
    newelShaftGeo.dispose();
    lotusFinialGeo.dispose();

    const railSegments = [
        [[-railX, railZ], [-0.84 * S, railZ]],
        [[0.84 * S, railZ], [railX, railZ]],
        [[-railX, -railZ], [-0.66 * S, -railZ]],
        [[0.66 * S, -railZ], [railX, -railZ]],
        [[-railX, -railZ], [-railX, 0]],
        [[-railX, 0], [-railX, railZ]],
        [[railX, -railZ], [railX, 0]],
        [[railX, 0], [railX, railZ]]
    ];
    const spindleGeo = makeRoundedBox(0.048 * S, balH - 0.06 * S, 0.048 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < railSegments.length; i++) {
        const [[x0, z0], [x1, z1]] = railSegments[i];
        const dx = x1 - x0, dz = z1 - z0;
        const len = Math.hypot(dx, dz);
        const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
        const alongX = Math.abs(dx) >= Math.abs(dz);
        const rW = alongX ? Math.max(0.08 * S, len - 0.08 * S) : 0.075 * S;
        const rD = alongX ? 0.075 * S : Math.max(0.08 * S, len - 0.08 * S);
        const topRail = makeMesh(`balustrade_top_${i + 1}`, makeRoundedBox(rW, 0.07 * S, rD, 0.014 * S, 1, 2.5), matMarble);
        topRail.position.set(mx, L.deckY + balH - 0.065 * S, mz);
        const lowRail = makeMesh(`balustrade_low_${i + 1}`, makeRoundedBox(rW, 0.065 * S, rD, 0.012 * S, 1, 2.5), matMarble);
        lowRail.position.set(mx, L.deckY + 0.06 * S, mz);
        animGroup.add(topRail, lowRail);

        const count = Math.max(2, Math.round(len / (0.42 * S)));
        for (let j = 1; j < count; j++) {
            const t = j / count;
            const sp = makeMesh(`balustrade_spindle_${i + 1}_${j}`, spindleGeo, matMarble);
            sp.position.set(x0 + dx * t, L.deckY + balH * 0.48, z0 + dz * t);
            animGroup.add(sp);
        }
    }
    spindleGeo.dispose();

    // 3. Vermilion Colonnade, Stone Drum Bases & Dougong Eaves Brackets
    const colBaseGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.17 * S, 0.05 * S], [0.14 * S, 0.11 * S], [0.125 * S, 0.15 * S], [0, 0.15 * S]
    ], 12);
    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.05, 0], [L.rColumn, L.coreH * 0.55], [L.rColumn * 0.92, L.coreH], [0, L.coreH]
    ], 12);
    const dougongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.20 * S, 0.36 * S, 0.025 * S, 1, 2.5, 1.18));

    const colCoords = [
        [-L.colX, L.colZ], [L.colX, L.colZ], [-L.colX, -L.colZ], [L.colX, -L.colZ],
        [-L.colX * 0.38, L.colZ], [L.colX * 0.38, L.colZ],
        [-L.colX * 0.38, -L.colZ], [L.colX * 0.38, -L.colZ]
    ];
    for (let i = 0; i < colCoords.length; i++) {
        const [cx, cz] = colCoords[i];
        const cBase = makeMesh(`pavilion_col_drum_${i + 1}`, colBaseGeo, matMarble);
        cBase.position.set(cx, L.deckY - 0.015 * S, cz);
        const col = makeMesh(`pavilion_column_${i + 1}`, colShaftGeo, matLacquer);
        col.position.set(cx, L.deckY + 0.11 * S, cz);
        const dg = makeMesh(`pavilion_dougong_${i + 1}`, dougongGeo, matTimber);
        dg.position.set(cx, L.deckY + L.coreH + 0.06 * S, cz);
        animGroup.add(cBase, col, dg);
    }
    colBaseGeo.dispose();
    colShaftGeo.dispose();
    dougongGeo.dispose();

    // Perimeter Architrave Ring Beams
    const beamY = L.deckY + L.coreH + 0.01 * S;
    for (const sgn of [-1, 1]) {
        const fb = makeMesh(`pavilion_beam_${sgn > 0 ? 'front' : 'back'}`, makeRoundedBox(L.colX * 2 + 0.30 * S, 0.18 * S, 0.22 * S, 0.025 * S, 1, 2.5), matLacquer);
        fb.position.set(0, beamY, sgn * L.colZ);
        const sb = makeMesh(`pavilion_beam_${sgn > 0 ? 'left' : 'right'}`, makeRoundedBox(0.22 * S, 0.18 * S, L.colZ * 2 + 0.26 * S, 0.025 * S, 1, 2.5), matLacquer);
        sb.position.set(sgn * L.colX, beamY - 0.012 * S, 0);
        animGroup.add(fb, sb);
    }

    // 4. Tapered Inner Sanctuary Core, Recessed Double Doors & Shoji Windows
    const wallBaseY = L.deckY - 0.02 * S;
    const coreWalls = markNamedPart(makeMesh('pavilion_sanctuary_core', makeRoundedBox(L.coreW, L.coreH + 0.08 * S, L.coreD, 0.05 * S, 2, 2.45, 0.94), matPlaster));
    coreWalls.position.set(0, wallBaseY + (L.coreH + 0.08 * S) * 0.5, 0);
    animGroup.add(coreWalls);

    const coreDado = makeMesh('pavilion_core_dado', makeRoundedBox(L.coreW + 0.09 * S, 0.46 * S, L.coreD + 0.09 * S, 0.04 * S, 1, 2.5), matMarble);
    coreDado.position.set(0, wallBaseY + 0.23 * S, 0);
    animGroup.add(coreDado);

    // Front Recessed Ceremonial Double-Door Vestibule
    const frontDoor = markNamedPart(makeMesh('pavilion_front_door', makeRecessedPanel(1.24 * S, 1.64 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matLacquer));
    frontDoor.position.set(0, wallBaseY + 0.84 * S, L.coreD * 0.5 + 0.03 * S);
    animGroup.add(frontDoor);

    const doorGlowBacking = makeMesh('pavilion_door_shoji', makeRoundedBox(0.96 * S, 1.38 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlowBacking.position.set(0, wallBaseY + 0.84 * S, L.coreD * 0.5 + 0.04 * S);
    const doorMullionV = makeMesh('pavilion_door_mullion_v', makeRoundedBox(0.07 * S, 1.42 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTimber);
    doorMullionV.position.set(0, wallBaseY + 0.84 * S, L.coreD * 0.5 + 0.075 * S);
    const doorMullionH = makeMesh('pavilion_door_mullion_h', makeRoundedBox(0.98 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTimber);
    doorMullionH.position.set(0, wallBaseY + 1.02 * S, L.coreD * 0.5 + 0.085 * S);
    animGroup.add(doorGlowBacking, doorMullionV, doorMullionH);

    // Imperial Lintel Plaque under Front Eaves Beam
    const lintelPlaque = markNamedPart(makeMesh('pavilion_imperial_plaque', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.46 * S, 0.11 * S, 0.022 * S, 1, 2.5)), matTimber));
    lintelPlaque.position.set(0, beamY - 0.16 * S, L.colZ + 0.14 * S);
    lintelPlaque.rotation.x = 0.18;
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('pavilion_lintel_art', lintelPlaque, matLintelDecal, [1.04 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Side & Back Recessed Shoji Lattice Windows
    const winFrameGeo = makeRecessedPanel(0.94 * S, 0.94 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.72 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winBarGeo = makeRoundedBox(0.74 * S, 0.055 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const winY = wallBaseY + 1.32 * S;
    const taperWin = 1 - 0.06 * ((winY - wallBaseY) / (L.coreH + 0.08 * S));
    const slopeZ = Math.atan2(L.coreD * 0.5 * 0.06, L.coreH + 0.08 * S);
    const slopeX = Math.atan2(L.coreW * 0.5 * 0.06, L.coreH + 0.08 * S);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0, -(L.coreD * 0.5 * taperWin + 0.03 * S), Math.PI, -slopeZ],
        [2, L.coreW * 0.5 * taperWin + 0.03 * S, 0, Math.PI * 0.5, -slopeX],
        [3, -(L.coreW * 0.5 * taperWin + 0.03 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`pavilion_win_frame_${wi}`, winFrameGeo, matLacquer);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`pavilion_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`pavilion_win_bar_${wi}`, winBarGeo, matTimber);
        wb.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        animGroup.add(wf, wg, wb);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winBarGeo.dispose();

    // 5. Sweeping Lower Flared Imperial Roof + Matching Gables
    const roofBaseY = beamY + 0.10 * S;
    const lowerRoof = markNamedPart(makeMesh('pavilion_lower_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    lowerRoof.position.set(0, roofBaseY, 0);
    animGroup.add(lowerRoof);

    const gHalfD = L.coreD * 0.46;
    const lowerGablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.coreW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        lowerGablePts.push([gz, gy]);
    }
    lowerGablePts.push([gHalfD, -0.04 * S]);
    const lowerGableGeo = makeBeveledExtrude(lowerGablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`pavilion_lower_gable_${sgn > 0 ? 'l' : 'r'}`, lowerGableGeo, matPlaster);
        g.position.set(sgn * (L.coreW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    lowerGableGeo.dispose();

    // Back eaves Wadang medallion badge (512px Civilization Motif)
    const backEavesBadge = makeMesh('pavilion_back_medallion_pad', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0, 0.05 * S]], 16), matTimber);
    backEavesBadge.rotation.x = -Math.PI * 0.5;
    backEavesBadge.position.set(0, beamY - 0.12 * S, -(L.colZ + 0.10 * S));
    animGroup.add(backEavesBadge);
    mountSurfaceDecal('pavilion_back_wadang', backEavesBadge, matWadangDecal, [0.38 * S, 0.38 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // Corner eaves wind-bells on lower roof
    const bellGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.052 * S, 0.08 * S], [0.038 * S, 0.14 * S], [0.015 * S, 0.17 * S], [0, 0.18 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.roofW * 0.47);
            const bz = sz * (L.roofD * 0.47);
            const eaveY = roofBaseY + evalFlaredRoofY(bx, bz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            makeStrutBetween(`eave_bell_cord_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [bx, eaveY + 0.02 * S, bz], [bx, eaveY - 0.16 * S, bz], 0.01 * S, matGold, { parent: animGroup, embed: 0.02 * S });
            const bell = makeMesh(`eave_bell_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bellGeo, matGold);
            bell.position.set(bx, eaveY - 0.30 * S, bz);
            animGroup.add(bell);
        }
    }
    bellGeo.dispose();

    // 6. Optional Double-Eave Upper Clerestory + Topmost Dragon-Ridge Assembly
    let topRidgeY = roofBaseY + L.pitchH + 0.06 * S;
    let topRidgeHalfW = L.roofW * 0.46;

    if (L.isDoubleEave) {
        const upperBaseY = roofBaseY + L.pitchH * 0.62;
        const upperCore = markNamedPart(makeMesh('pavilion_upper_clerestory', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.04 * S, 2, 2.45, 0.93), matLacquer));
        upperCore.position.set(0, upperBaseY + L.upperH * 0.5, 0);
        animGroup.add(upperCore);

        const upperBand = makeMesh('pavilion_upper_trim', makeRoundedBox(L.upperW + 0.12 * S, 0.12 * S, L.upperD + 0.12 * S, 0.02 * S, 1, 2.5), matTimber);
        upperBand.position.set(0, upperBaseY + L.upperH - 0.06 * S, 0);
        animGroup.add(upperBand);

        for (const sgn of [-1, 1]) {
            const slit = makeMesh(`pavilion_clerestory_glow_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(L.upperW * 0.68, 0.28 * S, 0.05 * S, 0.01 * S, 1, 2.6), matGlow, false);
            slit.position.set(0, upperBaseY + L.upperH * 0.56, sgn * (L.upperD * 0.495));
            animGroup.add(slit);
        }

        const upperRoofBaseY = upperBaseY + L.upperH - 0.04 * S;
        const upperRoof = markNamedPart(makeMesh('pavilion_upper_roof', makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.92, L.upperRoofSag, { ridgeAxis: 'x' }), matRoof));
        upperRoof.position.set(0, upperRoofBaseY, 0);
        animGroup.add(upperRoof);

        const ugHalfD = L.upperD * 0.46;
        const upperGablePts = [[-ugHalfD, -0.04 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -ugHalfD + (k / 8) * ugHalfD * 2;
            const gy = evalFlaredRoofY(L.upperW * 0.45, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.upperRoofSag, 'x') + 0.035 * S;
            upperGablePts.push([gz, gy]);
        }
        upperGablePts.push([ugHalfD, -0.04 * S]);
        const upperGableGeo = makeBeveledExtrude(upperGablePts, 0.16 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`pavilion_upper_gable_${sgn > 0 ? 'l' : 'r'}`, upperGableGeo, matPlaster);
            ug.position.set(sgn * (L.upperW * 0.44), upperRoofBaseY, 0);
            animGroup.add(ug);
        }
        upperGableGeo.dispose();

        topRidgeY = upperRoofBaseY + L.upperPitchH + 0.05 * S;
        topRidgeHalfW = L.upperRoofW * 0.46;
    }

    // Imperial Dragon-Ridge Beam, Twin Chiwen Dragon Finials & Flaming Pearl
    const ridgeBeam = markNamedPart(makeMesh('pavilion_dragon_ridge', bakeConvexEdgeHighlight(makeRoundedBox(topRidgeHalfW * 2 + 0.24 * S, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matGold));
    ridgeBeam.position.set(0, topRidgeY, 0);
    animGroup.add(ridgeBeam);

    const rPearl = 0.16 * S;
    const pearlBaseGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.20 * S, 0.07 * S], [0.12 * S, 0.15 * S], [0.15 * S, 0.22 * S], [0.09 * S, 0.27 * S], [0, 0.28 * S]
    ], 12);
    const pearlBase = markNamedPart(makeMesh('pavilion_pearl_pedestal', pearlBaseGeo, matGold));
    pearlBase.position.set(0, topRidgeY + 0.08 * S, 0);
    const pearlOrb = makeMesh('pavilion_flaming_pearl', makeSmoothBlob(rPearl, { wSeg: 12, hSeg: 10, amp: 0.04, scaleY: 1.18 }), matGlow, false);
    pearlOrb.position.set(0, topRidgeY + 0.44 * S, 0);
    animGroup.add(pearlBase, pearlOrb);
    pearlBaseGeo.dispose();

    const chiwenFinGeo = makeBeveledExtrude([
        [0, 0], [0.22 * S, 0.06 * S], [0.30 * S, 0.26 * S], [0.16 * S, 0.48 * S], [0.02 * S, 0.36 * S], [-0.06 * S, 0.12 * S]
    ], 0.07 * S, 0.015 * S, { cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const endX = sgn * (topRidgeHalfW + 0.04 * S);
        const dragonBody = markNamedPart(makeMesh(
            `pavilion_chiwen_dragon_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [endX - sgn * 0.12 * S, topRidgeY - 0.02 * S, 0],
                [endX + sgn * 0.05 * S, topRidgeY + 0.16 * S, 0],
                [endX + sgn * 0.14 * S, topRidgeY + 0.44 * S, 0],
                [endX - sgn * 0.04 * S, topRidgeY + 0.62 * S, 0],
                [endX - sgn * 0.18 * S, topRidgeY + 0.56 * S, 0]
            ], [0.11 * S, 0.12 * S, 0.10 * S, 0.085 * S, 0.055 * S], 14, 8, { normalHint: [0, 0, 1] }),
            matGold
        ));
        const dragonFin = makeMesh(`pavilion_chiwen_fin_${sgn > 0 ? 'l' : 'r'}`, chiwenFinGeo, matGold);
        dragonFin.position.set(endX + sgn * 0.04 * S, topRidgeY + 0.14 * S, 0);
        if (sgn < 0) dragonFin.rotation.y = Math.PI;
        animGroup.add(dragonBody, dragonFin);
    }
    chiwenFinGeo.dispose();

    // 7. Hero Asymmetric Courtyard Storytelling Accents (Clamped Inside Plinth Footprint)
    if (L.hasCourtyardAccents) {
        const maxPropX = L.plinthW * 0.5 - 0.42 * S;
        const maxPropZ = L.plinthD * 0.5 - 0.42 * S;

        // A. Front-Left (+X, +Z) Sculpted Courtyard Bonsai Pine in Stone Planter
        const bonsaiX = Math.min(L.daisW * 0.46, maxPropX);
        const bonsaiZ = Math.min(L.daisD * 0.5 + 0.16 * S, maxPropZ);
        const planter = markNamedPart(makeMesh('courtyard_bonsai_planter', makeRoundedBox(0.68 * S, 0.24 * S, 0.68 * S, 0.04 * S, 2, 2.4), matMarble));
        planter.position.set(bonsaiX, L.plinthH1 + 0.10 * S, bonsaiZ);
        const trunk = makeMesh('courtyard_bonsai_trunk', makeTaperedTube([
            [bonsaiX, L.plinthH1 + 0.14 * S, bonsaiZ],
            [bonsaiX + 0.06 * S, L.plinthH1 + 0.56 * S, bonsaiZ + 0.04 * S],
            [bonsaiX - 0.10 * S, L.plinthH1 + 0.98 * S, bonsaiZ - 0.05 * S],
            [bonsaiX - 0.18 * S, L.plinthH1 + 1.24 * S, bonsaiZ + 0.04 * S]
        ], [0.11 * S, 0.08 * S, 0.06 * S, 0.04 * S], 12, 8), matTimber);
        animGroup.add(planter, trunk);

        const puffSpecs = [
            [bonsaiX - 0.18 * S, L.plinthH1 + 1.32 * S, bonsaiZ + 0.04 * S, 0.34 * S, 1.35, 0.62, 1.15],
            [bonsaiX + 0.14 * S, L.plinthH1 + 1.04 * S, bonsaiZ + 0.10 * S, 0.28 * S, 1.25, 0.58, 1.10],
            [bonsaiX - 0.28 * S, L.plinthH1 + 0.94 * S, bonsaiZ - 0.12 * S, 0.24 * S, 1.20, 0.55, 1.05]
        ];
        for (let i = 0; i < puffSpecs.length; i++) {
            const [px, py, pz, pr, sx, sy, sz] = puffSpecs[i];
            const puff = makeMesh(`courtyard_bonsai_canopy_${i + 1}`, makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i }), matFoliage);
            puff.position.set(px, py, pz);
            animGroup.add(puff);
        }

        // B. Front-Right (-X, +Z) Bronze Tripod Incense Censer (Ding)
        const censerX = -Math.min(L.daisW * 0.44, maxPropX);
        const censerZ = Math.min(L.daisD * 0.5 + 0.15 * S, maxPropZ);
        const censerPad = makeMesh('courtyard_censer_pad', makeRoundedBox(0.58 * S, 0.10 * S, 0.58 * S, 0.025 * S, 1, 2.5), matMarble);
        censerPad.position.set(censerX, L.plinthH1 + 0.04 * S, censerZ);
        const censerBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.12 * S], [0.20 * S, 0.26 * S], [0.24 * S, 0.30 * S], [0.18 * S, 0.32 * S], [0, 0.28 * S]
        ], 14);
        const censerBowl = markNamedPart(makeMesh('courtyard_bronze_censer', censerBowlGeo, matBronze));
        censerBowl.position.set(censerX, L.plinthH1 + 0.26 * S, censerZ);
        const censerEmber = makeMesh('courtyard_censer_ember', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.45 }), matGlow, false);
        censerEmber.position.set(censerX, L.plinthH1 + 0.56 * S, censerZ);
        animGroup.add(censerPad, censerBowl, censerEmber);
        censerBowlGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `censer_leg_${k + 1}`,
                [censerX + Math.cos(ang) * 0.16 * S, L.plinthH1 + 0.08 * S, censerZ + Math.sin(ang) * 0.16 * S],
                [censerX + Math.cos(ang) * 0.11 * S, L.plinthH1 + 0.34 * S, censerZ + Math.sin(ang) * 0.11 * S],
                0.026 * S, matBronze, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // C. Front-Right Hanging Palace Lantern on Bracket Arm
        const lArmX = -L.colX;
        const lArmY = beamY - 0.10 * S;
        const lTipZ = L.colZ + 0.46 * S;
        makeStrutBetween('lantern_bracket_arm', [lArmX, lArmY, L.colZ], [lArmX, lArmY, lTipZ + 0.06 * S], 0.028 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain_hang', [lArmX, lArmY, lTipZ], [lArmX, lArmY - 0.22 * S, lTipZ], 0.012 * S, matGold, { parent: animGroup, embed: 0.018 * S });
        const lanternGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.16 * S, 0.12 * S], [0.18 * S, 0.24 * S], [0.15 * S, 0.35 * S], [0.07 * S, 0.40 * S], [0, 0.42 * S]
        ], 12);
        const lanternBody = markNamedPart(makeMesh('courtyard_hanging_lantern', lanternGeo, matGlow, false));
        lanternBody.position.set(lArmX, lArmY - 0.62 * S, lTipZ);
        const lanternCap = makeMesh('courtyard_lantern_cap', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.018 * S, 1, 2.5), matGold);
        lanternCap.position.set(lArmX, lArmY - 0.21 * S, lTipZ);
        const lanternTassel = makeMesh('courtyard_lantern_tassel', makeLatheProfile([[0, 0], [0.035 * S, 0.04 * S], [0.02 * S, 0.16 * S], [0, 0.18 * S]], 8), matLacquer);
        lanternTassel.position.set(lArmX, lArmY - 0.78 * S, lTipZ);
        animGroup.add(lanternBody, lanternCap, lanternTassel);
        lanternGeo.dispose();

        // D. Back-Left (+X, -Z) Courtyard Stone Lantern for Back-3/4 Balance
        const slX = Math.min(L.daisW * 0.44, maxPropX);
        const slZ = -Math.min(L.daisD * 0.5 + 0.14 * S, maxPropZ);
        const slStem = makeMesh('courtyard_stone_lantern_stem', makeRoundedBox(0.24 * S, 0.68 * S, 0.24 * S, 0.03 * S, 1, 2.5, 0.88), matMarble);
        slStem.position.set(slX, L.plinthH1 + 0.32 * S, slZ);
        const slBox = makeMesh('courtyard_stone_lantern_glow', makeRoundedBox(0.20 * S, 0.24 * S, 0.20 * S, 0.02 * S, 1, 2.5), matGlow, false);
        slBox.position.set(slX, L.plinthH1 + 0.76 * S, slZ);
        const slCap = makeMesh('courtyard_stone_lantern_cap', makeFlaredRoof(0.46 * S, 0.18 * S, 0.46 * S, 0.06 * S, 0.04 * S, { ridgeAxis: 'x' }), matMarble);
        slCap.position.set(slX, L.plinthH1 + 0.86 * S, slZ);
        animGroup.add(slStem, slBox, slCap);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthD * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topRidgeY + 0.62 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, beamY - 0.16 * S, L.colZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthDais], { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreWalls, frontDoor], { name: 'col_pavilion_core', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pavilion_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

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