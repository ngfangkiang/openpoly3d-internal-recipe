// Asset: urban_gazebo | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'urban_gazebo',
    name: 'Urban Park Gazebo',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'seating_shelter', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['building', 'gazebo', 'pavilion', 'urban', 'park', 'plaza', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_slate', options: ['civic_slate', 'botanical_sage', 'terracotta_plaza'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_cupola', options: ['tiered_cupola', 'classic_pyramid'] },
        hasBenchAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic Slate Gazebo', values: { colorway: 'civic_slate', accentColor: '', footprintWidth: 4.4, roofStyle: 'tiered_cupola', hasBenchAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Shelter', values: { colorway: 'botanical_sage', accentColor: '', footprintWidth: 3.8, roofStyle: 'classic_pyramid', hasBenchAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Plaza Pavilion', values: { colorway: 'terracotta_plaza', accentColor: '', footprintWidth: 5.2, roofStyle: 'tiered_cupola', hasBenchAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Park Gazebo', values: { colorway: 'civic_slate', accentColor: '#FF9E2C', footprintWidth: 4.6, roofStyle: 'tiered_cupola', hasBenchAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Botanical Pavilion', values: { colorway: 'botanical_sage', accentColor: '#00E5FF', footprintWidth: 4.8, roofStyle: 'classic_pyramid', hasBenchAndSign: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_park_bench', 'urban_street_lantern', 'urban_flower_planter', 'urban_plaza_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_slate', 'botanical_sage', 'terracotta_plaza'], 'civic_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.2, 4.4);
    const roofStyle = pick(options.roofStyle, ['tiered_cupola', 'classic_pyramid'], 'tiered_cupola');
    const hasBenchAndSign = options.hasBenchAndSign !== undefined ? Boolean(options.hasBenchAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasBenchAndSign, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_slate: { stone: '#8A929C', deck: '#DDD6CA', timber: '#8C5E35', iron: '#363D47', roof: '#3B5268', brass: '#D4A24C', foliage: '#4F9E45', bloom: '#F27C6B', glow: '#FF9E2C' },
        botanical_sage: { stone: '#8F958B', deck: '#E4DFD3', timber: '#9C6B3F', iron: '#2F3C37', roof: '#336B52', brass: '#D4A24C', foliage: '#56A846', bloom: '#F4C44E', glow: '#FFBE42' },
        terracotta_plaza: { stone: '#9A8C80', deck: '#EAE0D0', timber: '#7A4E2B', iron: '#3D3634', roof: '#A64B3A', brass: '#D4A24C', foliage: '#4A9642', bloom: '#F29F58', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfFoot = footprintWidth * 0.5;
    const L = strictLayout({
        S,
        rPlinth: (halfFoot + 0.58) * S,
        plinthH: 0.22 * S,
        rDeck: (halfFoot + 0.24) * S,
        deckH: 0.18 * S,
        rColRing: (halfFoot - 0.14) * S,
        colH: 2.38 * S,
        fasciaH: 0.24 * S,
        rRoof: (halfFoot + 0.62) * S,
        roofH: 1.38 * S,
        rCupola: (halfFoot * 0.34) * S,
        cupolaH: 0.68 * S,
        cupolaRoofH: 0.52 * S,
        finialH: 0.48 * S,
        railTopH: 0.88 * S,
        railBotH: 0.14 * S
    });

    const matStone = makeMat('mat_gazebo_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matDeck = makeMat('mat_gazebo_deck', 'stone_mineral', { color: pal.deck, roughness: 0.82, metalness: 0.02 });
    const matTimber = makeMat('mat_gazebo_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_gazebo_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_gazebo_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gazebo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_gazebo_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matBloom = makeMat('mat_gazebo_bloom', 'cloth_accent', { color: pal.bloom, roughness: 0.62, metalness: 0.02 });
    const matGlass = makeMat('mat_gazebo_glass', 'glass_clear', { color: '#C6E7F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_gazebo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gazebo_stone) matByName.mat_gazebo_stone.color.set(p.stone);
        if (matByName.mat_gazebo_deck) matByName.mat_gazebo_deck.color.set(p.deck);
        if (matByName.mat_gazebo_timber) matByName.mat_gazebo_timber.color.set(p.timber);
        if (matByName.mat_gazebo_roof) matByName.mat_gazebo_roof.color.set(p.roof);
        if (matByName.mat_gazebo_iron) matByName.mat_gazebo_iron.color.set(p.iron);
        if (matByName.mat_gazebo_brass) matByName.mat_gazebo_brass.color.set(p.brass);
        if (matByName.mat_gazebo_foliage) matByName.mat_gazebo_foliage.color.set(p.foliage);
        if (matByName.mat_gazebo_bloom) matByName.mat_gazebo_bloom.color.set(p.bloom);
        if (matByName.mat_gazebo_glow) {
            matByName.mat_gazebo_glow.color.set(g);
            setDayEmissive(matByName.mat_gazebo_glow, g, 0.22);
            setNightEmissive(matByName.mat_gazebo_glow, g, 1.55);
        }
    });

    const octRotY = Math.PI / 8;
    const cosOct = Math.cos(octRotY);

    // 1. Stepped Octagonal Stone Plinth & Deck
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH - 0.04 * S],
        [L.rPlinth - 0.04 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('gazebo_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = octRotY;
    animGroup.add(plinthMesh);

    const deckTopY = L.plinthH + L.deckH;
    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rDeck, L.plinthH - 0.015 * S],
        [L.rDeck, deckTopY - 0.03 * S],
        [L.rDeck - 0.035 * S, deckTopY],
        [0, deckTopY]
    ], 8));
    const deckMesh = markNamedPart(makeMesh('gazebo_deck_slab', deckGeo, matDeck));
    deckMesh.rotation.y = octRotY;
    animGroup.add(deckMesh);

    // Center Compass Rose / Civic Paving Medallion (Top-Down Detail)
    const matMedallion = makeCanvasDecal('mat_gazebo_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.46;
        ctx2d.fillStyle = pal.deck;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.stone;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? rOut * 0.72 : rOut * 0.48;
            ctx2d.fillStyle = i % 2 === 0 ? pal.roof : pal.brass;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a - 0.16) * (rOut * 0.18), cy + Math.sin(a - 0.16) * (rOut * 0.18));
            ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
            ctx2d.lineTo(cx + Math.cos(a + 0.16) * (rOut * 0.18), cy + Math.sin(a + 0.16) * (rOut * 0.18));
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.74, metalness: 0.12 });
    const medallionDia = L.rColRing * 1.12;
    mountSurfaceDecal('gazebo_floor_medallion', deckMesh, matMedallion, [medallionDia, medallionDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Front Entry Granite Steps (+Z Face)
    const deckApothem = L.rDeck * cosOct;
    const plinthApothem = L.rPlinth * cosOct;
    const stepW = L.rColRing * 0.68;
    const stepUpper = markNamedPart(makeMesh('gazebo_step_upper', bakeConvexEdgeHighlight(makeRoundedBox(stepW, L.deckH * 0.96, 0.46 * S, 0.03 * S, 2, 2.5)), matDeck));
    stepUpper.position.set(0, L.plinthH + L.deckH * 0.48 - 0.008 * S, deckApothem + 0.15 * S);
    const stepLower = markNamedPart(makeMesh('gazebo_step_lower', bakeConvexEdgeHighlight(makeRoundedBox(stepW + 0.24 * S, L.plinthH * 0.94, 0.48 * S, 0.03 * S, 2, 2.5)), matStone));
    stepLower.position.set(0, L.plinthH * 0.47, plinthApothem + 0.16 * S);
    animGroup.add(stepUpper, stepLower);

    const curbGeo = makeRoundedBox(0.18 * S, deckTopY * 0.92, 0.86 * S, 0.03 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`gazebo_step_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStone);
        curb.position.set(sgn * (stepW * 0.5 + 0.10 * S), deckTopY * 0.46, deckApothem + 0.34 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. 8 Sculpted Corner Columns, Bases, Capitals & Diagonal Knee Braces
    const colPositions = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        colPositions.push([Math.sin(ang) * L.rColRing, Math.cos(ang) * L.rColRing, ang]);
    }

    const colPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.03 * S, 2, 2.45, 0.92));
    const colShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.08 * S],
        [0.082 * S, 0.14 * S],
        [0.076 * S, L.colH - 0.34 * S],
        [0.098 * S, L.colH - 0.28 * S],
        [0.078 * S, L.colH - 0.22 * S],
        [0.115 * S, L.colH - 0.08 * S],
        [0.125 * S, L.colH],
        [0, L.colH]
    ], 8));
    const colCapGeo = makeRoundedBox(0.30 * S, 0.12 * S, 0.30 * S, 0.025 * S, 2, 2.5);

    const colBaseY = deckTopY - 0.02 * S;
    const eaveY = colBaseY + L.colH;
    for (let i = 0; i < 8; i++) {
        const [cx, cz, ang] = colPositions[i];
        const ped = makeMesh(`gazebo_col_pedestal_${i + 1}`, colPedestalGeo, matStone);
        ped.position.set(cx, colBaseY + 0.13 * S, cz);
        ped.rotation.y = ang;
        const shaft = markNamedPart(makeMesh(`gazebo_column_${i + 1}`, colShaftGeo, matIron));
        shaft.position.set(cx, colBaseY + 0.22 * S, cz);
        shaft.rotation.y = ang;
        const cap = makeMesh(`gazebo_col_capital_${i + 1}`, colCapGeo, matBrass);
        cap.position.set(cx, eaveY + 0.04 * S, cz);
        cap.rotation.y = ang;
        animGroup.add(ped, shaft, cap);
    }
    colPedestalGeo.dispose(); colShaftGeo.dispose(); colCapGeo.dispose();

    // 3. Octagonal Perimeter Fascia Beams, Knee Braces & Balustrades (Side 0 at +Z stays open!)
    const sideLen = 2 * L.rColRing * Math.sin(Math.PI / 8);
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideLen - 0.06 * S, L.fasciaH, 0.18 * S, 0.025 * S, 2, 2.5));
    const topRailGeo = makeRoundedBox(sideLen - 0.16 * S, 0.09 * S, 0.12 * S, 0.02 * S, 2, 2.45);
    const botRailGeo = makeRoundedBox(sideLen - 0.16 * S, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.45);
    const balusterGeo = makeRoundedBox(0.055 * S, L.railTopH - L.railBotH + 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    // Side order: pair (7,0) is front +Z! Let's index side k between corner k and (k+1)%8
    // Corner 0 is at +22.5 deg (+X, +Z), corner 7 is at -22.5 deg (-X, +Z) -> side 7 is the front +Z opening!
    for (let k = 0; k < 8; k++) {
        const cA = colPositions[k];
        const cB = colPositions[(k + 1) % 8];
        const mx = (cA[0] + cB[0]) * 0.5;
        const mz = (cA[1] + cB[1]) * 0.5;
        const faceAng = Math.atan2(mx, mz);

        const fascia = makeMesh(`gazebo_fascia_beam_${k + 1}`, fasciaGeo, matTimber);
        fascia.position.set(mx, eaveY + L.fasciaH * 0.42, mz);
        fascia.rotation.y = faceAng;
        animGroup.add(fascia);

        // Twin diagonal knee braces per span
        const dx = cB[0] - cA[0], dz = cB[1] - cA[1];
        for (const [bi, frac, colPt] of [[1, 0.24, cA], [2, 0.76, cB]]) {
            const pCol = [colPt[0], eaveY - 0.42 * S, colPt[1]];
            const pBeam = [cA[0] + dx * frac, eaveY + 0.02 * S, cA[1] + dz * frac];
            makeStrutBetween(`gazebo_brace_${k + 1}_${bi}`, pCol, pBeam, 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        }

        // Skip balustrade on front +Z entry (k === 7, where mz > 0 and |mx| < 0.01)
        const isFrontEntry = mz > L.rColRing * 0.75 && Math.abs(mx) < 0.05 * S;
        if (!isFrontEntry) {
            const topRail = makeMesh(`gazebo_rail_top_${k + 1}`, topRailGeo, matTimber);
            topRail.position.set(mx, deckTopY + L.railTopH, mz);
            topRail.rotation.y = faceAng;

            const botRail = makeMesh(`gazebo_rail_bot_${k + 1}`, botRailGeo, matIron);
            botRail.position.set(mx, deckTopY + L.railBotH, mz);
            botRail.rotation.y = faceAng;
            animGroup.add(topRail, botRail);

            for (let b = 1; b <= 3; b++) {
                const t = b / 4;
                const bx = cA[0] + dx * t;
                const bz = cA[1] + dz * t;
                const bal = makeMesh(`gazebo_baluster_${k + 1}_${b}`, balusterGeo, matIron);
                bal.position.set(bx, deckTopY + (L.railTopH + L.railBotH) * 0.5, bz);
                bal.rotation.y = faceAng;
                animGroup.add(bal);
            }
        }
    }
    fasciaGeo.dispose(); topRailGeo.dispose(); botRailGeo.dispose(); balusterGeo.dispose();

    // 4. Interior Ceiling Rafters & Central Timber Boss
    const roofBaseY = eaveY + L.fasciaH - 0.03 * S;
    const bossY = roofBaseY + L.roofH * 0.42;
    const bossGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.32 * S, 0.08 * S], [0.24 * S, 0.20 * S], [0, 0.20 * S]
    ], 8);
    const ceilingBoss = markNamedPart(makeMesh('gazebo_ceiling_boss', bossGeo, matTimber));
    ceilingBoss.position.set(0, bossY, 0);
    ceilingBoss.rotation.y = octRotY;
    animGroup.add(ceilingBoss);

    for (let i = 0; i < 8; i++) {
        const [cx, cz] = colPositions[i];
        makeStrutBetween(`gazebo_rafter_${i + 1}`, [cx * 0.94, eaveY + 0.08 * S, cz * 0.94], [0, bossY + 0.10 * S, 0], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 5. Octagonal Flared Pavilion Roof + Hip Ridge Ribs + Tiered Cupola / Finial
    const roofTopY = roofBaseY + L.roofH;
    const mainRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.14 * S],
        [L.rRoof - 0.10 * S, 0.04 * S],
        [L.rRoof, 0],
        [L.rRoof, 0.14 * S],
        [L.rRoof * 0.74, L.roofH * 0.40],
        [L.rRoof * 0.45, L.roofH * 0.74],
        [L.rRoof * 0.22, L.roofH * 0.96],
        [0, L.roofH]
    ], 8));
    const mainRoof = markNamedPart(makeMesh('gazebo_main_roof', mainRoofGeo, matRoof));
    mainRoof.position.set(0, roofBaseY, 0);
    mainRoof.rotation.y = octRotY;
    animGroup.add(mainRoof);

    // 8 Raised Hip Ridge Ribs for crisp 3/4 and top-down silhouette
    const ribTopR = roofStyle === 'tiered_cupola' ? L.rCupola * 0.95 : 0.14 * S;
    const ribTopY = roofStyle === 'tiered_cupola' ? roofBaseY + L.roofH * 0.92 : roofTopY - 0.02 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const ex = Math.sin(ang) * (L.rRoof - 0.02 * S);
        const ez = Math.cos(ang) * (L.rRoof - 0.02 * S);
        const tx = Math.sin(ang) * ribTopR;
        const tz = Math.cos(ang) * ribTopR;
        makeStrutBetween(`gazebo_roof_rib_${i + 1}`, [ex, roofBaseY + 0.15 * S, ez], [tx, ribTopY, tz], [0.048 * S, 0.038 * S], matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    let apexY = roofTopY;
    if (roofStyle === 'tiered_cupola') {
        const cupBaseY = roofBaseY + L.roofH * 0.80;
        const cupDrumGeo = makeLatheProfile([
            [0, 0],
            [L.rCupola * 1.06, 0],
            [L.rCupola * 1.06, 0.12 * S],
            [L.rCupola * 0.94, 0.16 * S],
            [L.rCupola * 0.94, L.cupolaH],
            [0, L.cupolaH]
        ], 8);
        const cupDrum = markNamedPart(makeMesh('gazebo_cupola_drum', cupDrumGeo, matIron));
        cupDrum.position.set(0, cupBaseY, 0);
        cupDrum.rotation.y = octRotY;
        animGroup.add(cupDrum);

        const cupGlowGeo = makeLatheProfile([
            [0, 0.18 * S],
            [L.rCupola * 0.97, 0.18 * S],
            [L.rCupola * 0.97, L.cupolaH - 0.08 * S],
            [0, L.cupolaH - 0.08 * S]
        ], 8);
        const cupGlow = makeMesh('gazebo_cupola_glow', cupGlowGeo, matGlow, false);
        cupGlow.position.set(0, cupBaseY, 0);
        cupGlow.rotation.y = octRotY;
        animGroup.add(cupGlow);

        const mullionGeo = makeRoundedBox(0.055 * S, L.cupolaH - 0.12 * S, 0.055 * S, 0.01 * S, 1, 2.5);
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI / 4);
            const m = makeMesh(`gazebo_cupola_mullion_${i + 1}`, mullionGeo, matBrass);
            m.position.set(Math.sin(ang) * (L.rCupola * 0.99), cupBaseY + L.cupolaH * 0.52, Math.cos(ang) * (L.rCupola * 0.99));
            m.rotation.y = ang;
            animGroup.add(m);
        }
        mullionGeo.dispose();

        const cupRoofY = cupBaseY + L.cupolaH - 0.04 * S;
        const cupRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.08 * S],
            [L.rCupola * 1.38, 0],
            [L.rCupola * 1.38, 0.09 * S],
            [L.rCupola * 0.80, L.cupolaRoofH * 0.52],
            [L.rCupola * 0.24, L.cupolaRoofH * 0.94],
            [0, L.cupolaRoofH]
        ], 8));
        const cupRoof = markNamedPart(makeMesh('gazebo_cupola_roof', cupRoofGeo, matRoof));
        cupRoof.position.set(0, cupRoofY, 0);
        cupRoof.rotation.y = octRotY;
        animGroup.add(cupRoof);
        apexY = cupRoofY + L.cupolaRoofH;
    } else {
        const collarGeo = makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.42 * S, 0.14 * S], [0.22 * S, 0.24 * S], [0, 0.24 * S]
        ], 8);
        const collar = makeMesh('gazebo_crown_collar', collarGeo, matBrass);
        collar.position.set(0, roofTopY - 0.10 * S, 0);
        collar.rotation.y = octRotY;
        animGroup.add(collar);
        apexY = roofTopY + 0.10 * S;
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.10 * S, 0.09 * S],
        [0.16 * S, 0.18 * S],
        [0.06 * S, 0.28 * S],
        [0.045 * S, L.finialH - 0.06 * S],
        [0, L.finialH]
    ], 10));
    const finial = markNamedPart(makeMesh('gazebo_spire_finial', finialGeo, matBrass));
    finial.position.set(0, apexY - 0.04 * S, 0);
    animGroup.add(finial);

    // 6. Central Hanging Pendant Lantern
    const lanternY = eaveY - 0.36 * S;
    makeStrutBetween('gazebo_lantern_rod', [0, bossY + 0.04 * S, 0], [0, lanternY + 0.22 * S, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.16 * S, 0.10 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('gazebo_pendant_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternY + 0.12 * S, 0);
    animGroup.add(lanternCap);

    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.04 * S], [0.18 * S, 0.10 * S], [0.20 * S, 0.14 * S], [0, 0.14 * S]
    ], 8);
    const lanternBase = makeMesh('gazebo_pendant_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternY - 0.24 * S, 0);
    animGroup.add(lanternBase);

    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.18 * S, 0.24 * S], [0, 0.24 * S]
    ], 8);
    const lanternGlass = makeMesh('gazebo_pendant_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, lanternY - 0.11 * S, 0);
    animGroup.add(lanternGlass);

    const lanternBulb = makeMesh('gazebo_pendant_bulb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false);
    lanternBulb.position.set(0, lanternY, 0);
    animGroup.add(lanternBulb);

    // 7. Permanent Asymmetric Plaza Accents (Front-Left Lamp Bollard + Front-Right Stone Planter & Shrub)
    const bollardX = L.rColRing * 0.72;
    const bollardZ = deckApothem + 0.14 * S;
    const bollardPostGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.12 * S, 0.18 * S], [0.085 * S, 0.24 * S],
        [0.08 * S, 0.72 * S], [0.13 * S, 0.78 * S], [0.13 * S, 0.84 * S], [0, 0.84 * S]
    ], 8);
    const bollardPost = markNamedPart(makeMesh('gazebo_plaza_bollard', bollardPostGeo, matIron));
    bollardPost.position.set(bollardX, L.plinthH - 0.015 * S, bollardZ);
    const bollardLens = makeMesh('gazebo_bollard_lens', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.18 * S], [0, 0.18 * S]
    ], 8), matGlow, false);
    bollardLens.position.set(bollardX, L.plinthH + 0.81 * S, bollardZ);
    const bollardCap = makeMesh('gazebo_bollard_cap', makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.10 * S, 0.09 * S], [0, 0.11 * S]
    ], 8), matBrass);
    bollardCap.position.set(bollardX, L.plinthH + 0.98 * S, bollardZ);
    animGroup.add(bollardPost, bollardLens, bollardCap);

    // Front-Right Sculpted Planter + Vinyl Shrub Cluster (clamped cleanly inside plinth footprint)
    const planterX = -L.rColRing * 0.72;
    const planterZ = deckApothem + 0.12 * S;
    const planterPot = markNamedPart(makeMesh('gazebo_front_planter', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.42 * S, 0.50 * S, 0.04 * S, 2, 2.4, 1.10)), matStone));
    planterPot.position.set(planterX, L.plinthH + 0.19 * S, planterZ);
    planterPot.rotation.y = -0.36;
    animGroup.add(planterPot);

    const shrubMainGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.88, scaleZ: 1.05, seed: 11 });
    const shrubSideGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.12, scaleY: 0.90, scaleZ: 1.08, seed: 23 });
    const bloomGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, seed: 31 });
    const s1 = makeMesh('gazebo_front_shrub_1', shrubMainGeo, matFoliage);
    s1.position.set(planterX, L.plinthH + 0.50 * S, planterZ);
    const s2 = makeMesh('gazebo_front_shrub_2', shrubSideGeo, matFoliage);
    s2.position.set(planterX + 0.16 * S, L.plinthH + 0.45 * S, planterZ - 0.05 * S);
    const b1 = makeMesh('gazebo_front_bloom_1', bloomGeo, matBloom);
    b1.position.set(planterX - 0.10 * S, L.plinthH + 0.68 * S, planterZ + 0.12 * S);
    const b2 = makeMesh('gazebo_front_bloom_2', bloomGeo, matBloom);
    b2.position.set(planterX + 0.14 * S, L.plinthH + 0.62 * S, planterZ + 0.08 * S);
    animGroup.add(s1, s2, b1, b2);

    // 8. Structure Toggle: Interior Park Benches + Asymmetric Civic Noticeboard + Back-Left Planter
    if (hasBenchAndSign) {
        // 3 Interior Park Benches along back 3 sides (k = 2, 3, 4 -> facing center)
        const benchW = sideLen * 0.72;
        const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.08 * S, 0.42 * S, 0.02 * S, 2, 2.45));
        const backGeo = makeRoundedBox(benchW, 0.34 * S, 0.07 * S, 0.02 * S, 2, 2.45);
        const legGeo = makeRoundedBox(0.08 * S, 0.44 * S, 0.34 * S, 0.015 * S, 1, 2.5);

        for (const k of [2, 3, 4]) {
            const cA = colPositions[k];
            const cB = colPositions[(k + 1) % 8];
            const mx = (cA[0] + cB[0]) * 0.5;
            const mz = (cA[1] + cB[1]) * 0.5;
            const dist = Math.hypot(mx, mz);
            const nx = -mx / dist;
            const nz = -mz / dist;
            const faceInAng = Math.atan2(nx, nz);

            const bx = mx + nx * (0.34 * S);
            const bz = mz + nz * (0.34 * S);

            const seat = markNamedPart(makeMesh(`gazebo_bench_seat_${k}`, seatGeo, matTimber));
            seat.position.set(bx, deckTopY + 0.44 * S, bz);
            seat.rotation.y = faceInAng;

            const back = makeMesh(`gazebo_bench_back_${k}`, backGeo, matTimber);
            back.position.set(bx - nx * (0.18 * S), deckTopY + 0.72 * S, bz - nz * (0.18 * S));
            back.rotation.y = faceInAng;
            back.rotateX(-0.14);

            animGroup.add(seat, back);

            const tx = -nz, tz = nx;
            for (const sgn of [-1, 1]) {
                const leg = makeMesh(`gazebo_bench_leg_${k}_${sgn > 0 ? 'l' : 'r'}`, legGeo, matIron);
                leg.position.set(bx + tx * (sgn * benchW * 0.38), deckTopY + 0.21 * S, bz + tz * (sgn * benchW * 0.38));
                leg.rotation.y = faceInAng;
                animGroup.add(leg);
            }
        }
        seatGeo.dispose(); backGeo.dispose(); legGeo.dispose();

        // Asymmetric Civic Park Noticeboard on Front-Left Exterior Edge
        const signX = L.rColRing * 1.06;
        const signZ = L.rColRing * 0.36;
        const signRotY = 0.45;
        const boardH = 0.78 * S, boardW = 0.92 * S;
        const signBoard = markNamedPart(makeMesh('gazebo_park_noticeboard', makeRecessedPanel(boardW, boardH, 0.14 * S, 0.08 * S, 0.06 * S, 0.018 * S), matTimber));
        signBoard.position.set(signX, L.plinthH + 1.24 * S, signZ);
        signBoard.rotation.y = signRotY;
        const signHood = makeMesh('gazebo_noticeboard_hood', makeRoundedBox(boardW + 0.16 * S, 0.10 * S, 0.30 * S, 0.025 * S, 2, 2.4), matRoof);
        signHood.position.set(signX, L.plinthH + 1.66 * S, signZ);
        signHood.rotation.y = signRotY;
        animGroup.add(signBoard, signHood);

        const cosS = Math.cos(signRotY), sinS = Math.sin(signRotY);
        for (const sgn of [-1, 1]) {
            const px = signX + cosS * (sgn * boardW * 0.42);
            const pz = signZ - sinS * (sgn * boardW * 0.42);
            makeStrutBetween(`gazebo_sign_post_${sgn > 0 ? 'l' : 'r'}`, [px, L.plinthH - 0.02 * S, pz], [px, L.plinthH + 1.62 * S, pz], 0.038 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const matParkMap = makeCanvasDecal('mat_gazebo_park_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5EFE2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.roof;
            ctx2d.fillRect(0, 0, w, h * 0.24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('CIVIC PARK PAVILION', w * 0.5, h * 0.16, w - 48);
            ctx2d.fillStyle = '#CFE6C5';
            ctx2d.fillRect(36, h * 0.30, w - 72, h * 0.58);
            ctx2d.strokeStyle = pal.timber;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(56, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.5, h * 0.38, w - 56, h * 0.72);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.bloom;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.55, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 384, transparent: false, roughness: 0.45, metalness: 0.05 });
        mountSurfaceDecal('gazebo_noticeboard_map', signBoard, matParkMap, [boardW - 0.18 * S, boardH - 0.18 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Back-Left Planter & Shrub for 4-View Back-3/4 Storytelling
        const backPX = L.rColRing * 0.48;
        const backPZ = -(deckApothem + 0.14 * S);
        const backPot = makeMesh('gazebo_rear_planter', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.40 * S, 0.46 * S, 0.04 * S, 2, 2.4, 1.08)), matStone);
        backPot.position.set(backPX, L.plinthH + 0.18 * S, backPZ);
        backPot.rotation.y = 0.38;
        const bs1 = makeMesh('gazebo_rear_shrub_1', shrubMainGeo, matFoliage);
        bs1.position.set(backPX, L.plinthH + 0.48 * S, backPZ);
        const bs2 = makeMesh('gazebo_rear_shrub_2', shrubSideGeo, matFoliage);
        bs2.position.set(backPX - 0.16 * S, L.plinthH + 0.44 * S, backPZ + 0.04 * S);
        const bb1 = makeMesh('gazebo_rear_bloom_1', bloomGeo, matBloom);
        bb1.position.set(backPX + 0.08 * S, L.plinthH + 0.66 * S, backPZ - 0.08 * S);
        animGroup.add(backPot, bs1, bs2, bb1);
    }

    shrubMainGeo.dispose(); shrubSideGeo.dispose(); bloomGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, plinthApothem + 0.42 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.finialH - 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, deckMesh, stepLower, stepUpper], { name: 'col_gazebo_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainRoof, finial], { name: 'col_gazebo_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}