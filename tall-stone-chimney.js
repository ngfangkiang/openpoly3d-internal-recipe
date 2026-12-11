// Asset: tall_stone_chimney | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered medieval ashlar hearth base -> banded stone flue shaft -> parametric crown (pots / flared hood / battlements) + asymmetric buttress, iron auxiliary flue & firewood rack.

export const meta = {
    id: 'tall_stone_chimney',
    name: 'Tall Stone Chimney',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'hearth_firebox', 'night_glow', 'equippable_sockets'],
    sceneTags: ['chimney', 'stone', 'medieval', 'hearth', 'tower', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_ashlar', options: ['granite_ashlar', 'mossy_cobble', 'soot_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 6.4, min: 4.8, max: 8.2, step: 0.2 },
        capStyle: { type: 'select', group: 'structure', default: 'pot_crown', options: ['pot_crown', 'pitched_hood', 'open_battlement'] },
        hasSideButtressAndFlue: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Pot Chimney', values: { colorway: 'granite_ashlar', accentColor: '', stackHeight: 6.4, capStyle: 'pot_crown', hasSideButtressAndFlue: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Keep Stack', values: { colorway: 'mossy_cobble', accentColor: '', stackHeight: 4.8, capStyle: 'open_battlement', hasSideButtressAndFlue: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Forge Spire', values: { colorway: 'soot_sandstone', accentColor: '', stackHeight: 8.2, capStyle: 'pitched_hood', hasSideButtressAndFlue: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth Lit Night', values: { colorway: 'granite_ashlar', accentColor: '#FF7B24', stackHeight: 7.0, capStyle: 'pitched_hood', hasSideButtressAndFlue: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mossy Battlement Flue', values: { colorway: 'mossy_cobble', accentColor: '#FF9E2C', stackHeight: 5.8, capStyle: 'open_battlement', hasSideButtressAndFlue: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_stone_forge', 'stone_hearth_oven', 'medieval_tavern_signpost', 'stacked_firewood_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_ashlar', 'mossy_cobble', 'soot_sandstone'], 'granite_ashlar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 4.8, 8.2, 6.4);
    const capStyle = pick(options.capStyle, ['pot_crown', 'pitched_hood', 'open_battlement'], 'pot_crown');
    const hasSideButtressAndFlue = options.hasSideButtressAndFlue !== undefined ? Boolean(options.hasSideButtressAndFlue) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, capStyle, hasSideButtressAndFlue, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_ashlar: { stone: '#7C848F', trim: '#98A0AB', cap: '#A8583E', moss: '#4E8C46', glow: '#FF8C2A', crestBg: '#4A3828' },
        mossy_cobble: { stone: '#6D7A74', trim: '#87938B', cap: '#4B5E6B', moss: '#469640', glow: '#FFA236', crestBg: '#394A3A' },
        soot_sandstone: { stone: '#A38B70', trim: '#BDA589', cap: '#7E3E30', moss: '#648A44', glow: '#FF7420', crestBg: '#523424' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_ashlar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const baseY = plinthH - 0.02 * S;
    const baseH = 2.05 * S;
    const baseTopY = baseY + baseH;
    const shoulderH = 0.44 * S;
    const shaftBotY = baseTopY + shoulderH - 0.04 * S;
    const shaftH = Math.max(2.1, stackHeight - 2.95) * S;
    const shaftTopY = shaftBotY + shaftH;
    const corniceH = 0.34 * S;
    const corniceTopY = shaftTopY + corniceH - 0.03 * S;
    const topExtraH = capStyle === 'pot_crown' ? 0.86 * S : capStyle === 'pitched_hood' ? 0.96 * S : 0.44 * S;

    const L = strictLayout({
        S,
        plinthW: 3.10 * S, plinthH, plinthD: 2.85 * S,
        baseY, baseW: 2.05 * S, baseH, baseD: 1.85 * S, baseTaper: 0.90, baseTopY,
        shoulderH,
        shaftBotY, shaftBotW: 1.24 * S, shaftBotD: 1.18 * S, shaftH, shaftTaper: 0.78, shaftTopY,
        corniceH, corniceTopY,
        hearthW: 1.14 * S, hearthH: 1.12 * S, hearthD: 0.34 * S,
        topSocketY: corniceTopY + topExtraH,
        exhaustY: corniceTopY + topExtraH + 0.12 * S
    });

    const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_chimney_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matSoot = makeMat('mat_chimney_soot', 'stone_mineral', {
        color: '#2B2E33', roughness: 0.92, metalness: 0.0
    });
    const matCap = makeMat('mat_chimney_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.62, metalness: 0.04, microKind: 'roof_tiles'
    });
    const matWood = makeMat('mat_chimney_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matMoss = makeMat('mat_chimney_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_chimney_iron', 'metal_hardware', {
        color: '#373D47', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_chimney_brass', 'metal_hardware', {
        color: '#CFA04A', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_chimney_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_ashlar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
        if (matByName.mat_chimney_trim) matByName.mat_chimney_trim.color.set(p.trim);
        if (matByName.mat_chimney_cap) matByName.mat_chimney_cap.color.set(p.cap);
        if (matByName.mat_chimney_moss) matByName.mat_chimney_moss.color.set(p.moss);
        if (matByName.mat_chimney_ember) {
            matByName.mat_chimney_ember.color.set(g);
            setDayEmissive(matByName.mat_chimney_ember, g, 0.28);
            setNightEmissive(matByName.mat_chimney_ember, g, 1.55);
        }
    });

    const evalBaseScale = (y) => 1 - (1 - L.baseTaper) * Math.max(0, Math.min(1, (y - L.baseY) / L.baseH));
    const evalShaftScale = (u) => 1 - (1 - L.shaftTaper) * Math.max(0, Math.min(1, u));

    // 1. Miniature Plinth & Stepped Stone Apron
    const plinth = markNamedPart(makeMesh('chimney_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthLip = makeMesh('chimney_plinth_apron', makeRoundedBox(L.baseW + 0.36 * S, 0.16 * S, L.baseD + 0.36 * S, 0.05 * S, 2, 2.5), matStone);
    plinthLip.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(plinthLip);

    // 2. Chunky Tapered Hearth Base & Corner Quoins
    const hearthBase = markNamedPart(makeMesh('chimney_hearth_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.45, L.baseTaper), matStone));
    hearthBase.position.set(0, L.baseY + L.baseH * 0.5, 0);
    animGroup.add(hearthBase);

    const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.36 * S, 0.035 * S, 1, 2.55));
    for (let row = 0; row < 3; row++) {
        const qy = L.baseY + (0.36 + row * 0.62) * S;
        const sc = evalBaseScale(qy);
        const geo = row % 2 === 0 ? quoinLongGeo : quoinShortGeo;
        const halfX = L.baseW * 0.5 * sc - (row % 2 === 0 ? 0.12 : 0.07) * S;
        const halfZ = L.baseD * 0.5 * sc - (row % 2 === 0 ? 0.07 : 0.12) * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`hearth_quoin_${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, geo, matTrim);
                q.position.set(sx * halfX, qy, sz * halfZ);
                q.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
                animGroup.add(q);
            }
        }
    }
    quoinLongGeo.dispose();
    quoinShortGeo.dispose();

    // 3. Recessed Front Hearth Firebox (+Z), Lintel, Heraldic Crest, Embers & Iron Grate
    const hearthCenterY = L.baseY + L.hearthH * 0.5 + 0.06 * S;
    const zWallHearthBot = L.baseD * 0.5 * evalBaseScale(L.baseY + 0.06 * S);
    const hearthRecessDepth = 0.22 * S;
    const hearthCenterZ = zWallHearthBot + L.hearthD * 0.5 - (L.hearthD - hearthRecessDepth) + 0.03 * S;
    const hearthSurround = markNamedPart(makeMesh(
        'chimney_hearth_surround',
        makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.15 * S, hearthRecessDepth, 0.025 * S),
        matTrim
    ));
    hearthSurround.position.set(0, hearthCenterY, hearthCenterZ);
    animGroup.add(hearthSurround);

    const hearthLintel = markNamedPart(makeMesh(
        'chimney_hearth_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.24 * S, 0.26 * S, 0.34 * S, 0.04 * S, 2, 2.45)),
        matTrim
    ));
    hearthLintel.position.set(0, hearthCenterY + L.hearthH * 0.5 + 0.10 * S, hearthCenterZ + 0.02 * S);
    animGroup.add(hearthLintel);

    const hearthKeystone = makeMesh(
        'chimney_hearth_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.10 * S, 0.025 * S, 1, 2.5, 1.18)),
        matStone
    );
    hearthKeystone.position.set(0, hearthCenterY + L.hearthH * 0.5 + 0.12 * S, hearthCenterZ + 0.18 * S);
    animGroup.add(hearthKeystone);

    const hearthHearthSlab = makeMesh(
        'chimney_hearth_step',
        makeRoundedBox(L.hearthW + 0.34 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5),
        matTrim
    );
    hearthHearthSlab.position.set(0, L.plinthH + 0.11 * S, hearthCenterZ + 0.10 * S);
    animGroup.add(hearthHearthSlab);

    const recessBackZ = hearthCenterZ + L.hearthD * 0.5 - hearthRecessDepth;
    const emberY = hearthCenterY - L.hearthH * 0.5 + 0.22 * S;
    const emberBed = markNamedPart(makeMesh(
        'chimney_ember_bed',
        makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.45, scaleY: 0.45, scaleZ: 0.72, seed: 19 }),
        matEmber,
        false
    ));
    emberBed.position.set(0, emberY, recessBackZ + 0.10 * S);
    animGroup.add(emberBed);

    const logAngles = [-0.26, 0.24, 0.02];
    for (let li = 0; li < 3; li++) {
        const ly = emberY + (0.06 + li * 0.045) * S;
        const logGeo = makeTaperedTube(
            [[-0.24 * S, 0, 0], [0, 0.02 * S, 0], [0.24 * S, 0, 0]],
            [0.052 * S, 0.048 * S, 0.044 * S],
            6, 7
        );
        const logMesh = makeMesh(`hearth_firelog_${li + 1}`, logGeo, matWood);
        logMesh.position.set((li - 1) * 0.04 * S, ly, recessBackZ + 0.12 * S);
        logMesh.rotation.set(0.08 * (li - 1), logAngles[li], 0.10 * (li === 1 ? -1 : 1));
        animGroup.add(logMesh);
    }

    const grateZ = hearthCenterZ + L.hearthD * 0.5 - 0.045 * S;
    const grateBotY = hearthCenterY - L.hearthH * 0.5 + 0.17 * S;
    const grateTopY = hearthCenterY - L.hearthH * 0.5 + 0.44 * S;
    const grateHalfW = L.hearthW * 0.5 - 0.14 * S;
    makeStrutBetween('hearth_grate_rail_bot', [-grateHalfW - 0.03 * S, grateBotY, grateZ], [grateHalfW + 0.03 * S, grateBotY, grateZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('hearth_grate_rail_top', [-grateHalfW - 0.03 * S, grateTopY, grateZ], [grateHalfW + 0.03 * S, grateTopY, grateZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    for (let gi = -2; gi <= 2; gi++) {
        const gx = gi * (grateHalfW * 0.42);
        makeStrutBetween(`hearth_grate_bar_${gi + 3}`, [gx, grateBotY, grateZ], [gx, grateTopY, grateZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // 4. Rear Ash Cleanout Hatch (-Z Back Face for back_34 Polish)
    const backHatchY = L.baseY + 0.72 * S;
    const zWallBack = -(L.baseD * 0.5 * evalBaseScale(backHatchY));
    const backHatchD = 0.16 * S;
    const backHatch = markNamedPart(makeMesh(
        'chimney_ash_hatch',
        makeRecessedPanel(0.56 * S, 0.52 * S, backHatchD, 0.07 * S, 0.08 * S, 0.015 * S, { upAxis: '-z' }),
        matIron
    ));
    backHatch.position.set(0, backHatchY, zWallBack - backHatchD * 0.5 + 0.04 * S);
    animGroup.add(backHatch);

    const hingeGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    for (const dy of [-0.14 * S, 0.14 * S]) {
        const h = makeMesh(`ash_hatch_hinge_${dy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        h.position.set(0.18 * S, backHatchY + dy, zWallBack - backHatchD + 0.035 * S);
        animGroup.add(h);
    }
    hingeGeo.dispose();

    const ringPts = [];
    const rRing = 0.055 * S;
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
    }
    const hatchRing = makeMesh('ash_hatch_ring', makeTaperedTube(ringPts, 0.014 * S, 10, 6, { closed: true }), matBrass);
    hatchRing.position.set(-0.14 * S, backHatchY, zWallBack - backHatchD + 0.025 * S);
    animGroup.add(hatchRing);

    // 5. Stepped Corbel Shoulder Transition
    const shoulderLow = makeMesh(
        'chimney_shoulder_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.shoulderH * 0.58, L.baseD * 0.94, 0.05 * S, 2, 2.5, 0.88)),
        matTrim
    );
    shoulderLow.position.set(0, L.baseTopY + L.shoulderH * 0.25, 0);
    animGroup.add(shoulderLow);

    const shoulderHigh = makeMesh(
        'chimney_shoulder_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW + 0.28 * S, L.shoulderH * 0.56, L.shaftBotD + 0.28 * S, 0.05 * S, 2, 2.5, 0.88)),
        matStone
    );
    shoulderHigh.position.set(0, L.baseTopY + L.shoulderH * 0.72, 0);
    animGroup.add(shoulderHigh);

    // 6. Tall Tapered Chimney Shaft, Iron Tension Bands & Masonry Relief Stones
    const shaftMesh = markNamedPart(makeMesh(
        'chimney_shaft_main',
        makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotD, 0.07 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.6));
    for (const [bi, u] of [0.24, 0.54, 0.82].entries()) {
        const by = L.shaftBotY + L.shaftH * u;
        const sc = evalShaftScale(u);
        const bw = L.shaftBotW * sc + 0.08 * S;
        const bd = L.shaftBotD * sc + 0.08 * S;
        const band = markNamedPart(makeMesh(`chimney_iron_band_${bi + 1}`, makeRoundedBox(bw, 0.095 * S, bd, 0.018 * S, 1, 2.5), matIron));
        band.position.set(0, by, 0);
        animGroup.add(band);
        for (const [rx, rz] of [[bw * 0.44, bd * 0.5], [-bw * 0.44, bd * 0.5], [bw * 0.44, -bd * 0.5], [-bw * 0.44, -bd * 0.5]]) {
            const rv = makeMesh(`band_${bi + 1}_rivet_${rx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(rx, by, rz);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const brickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.55));
    const reliefSpecs = [
        [0.14, 0.22, '+z'], [0.38, -0.20, '+z'], [0.68, 0.16, '+z'],
        [0.20, -0.18, '-z'], [0.46, 0.20, '-z'], [0.74, -0.15, '-z'],
        [0.34, 0.16, '+x'], [0.64, -0.14, '+x'],
        [0.32, -0.18, '-x'], [0.66, 0.16, '-x']
    ];
    for (const [ri, [u, lateral, face]] of reliefSpecs.entries()) {
        const ry = L.shaftBotY + L.shaftH * u;
        const sc = evalShaftScale(u);
        const halfW = L.shaftBotW * 0.5 * sc;
        const halfD = L.shaftBotD * 0.5 * sc;
        const st = makeMesh(`shaft_ashlar_relief_${ri + 1}`, brickGeo, ri % 2 === 0 ? matTrim : matStone);
        if (face === '+z' || face === '-z') {
            const sgn = face === '+z' ? 1 : -1;
            st.position.set(lateral * S, ry, sgn * (halfD - 0.015 * S));
        } else {
            const sgn = face === '+x' ? 1 : -1;
            st.position.set(sgn * (halfW - 0.015 * S), ry, lateral * S);
            st.rotation.y = Math.PI * 0.5;
        }
        st.rotation.z += (rand() - 0.5) * 0.06;
        animGroup.add(st);
    }
    brickGeo.dispose();

    // 7. Front Guild Plaque Tablet (+Z Mid-Shaft) & 512px Civilization Motif Decal
    const plaqueU = 0.40;
    const plaqueY = L.shaftBotY + L.shaftH * plaqueU;
    const plaqueZWall = L.shaftBotD * 0.5 * evalShaftScale(plaqueU);
    const plaqueFrame = markNamedPart(makeMesh(
        'chimney_guild_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.62 * S, 0.14 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    plaqueFrame.position.set(0, plaqueY, plaqueZWall + 0.04 * S);
    animGroup.add(plaqueFrame);

    const crestMat = makeCanvasDecal('mat_chimney_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: '#E8BC52', accentColor: pal.cap
        });
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 44px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GUILD IV', w * 0.5, h * 0.88, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('chimney_guild_crest_decal', plaqueFrame, crestMat, [0.44 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 8. Hanging Iron Wall Lantern (+X Side of Shaft — Localized Night Accent)
    const lanternU = 0.44;
    const lanternArmY = L.shaftBotY + L.shaftH * lanternU;
    const lanternWallX = L.shaftBotW * 0.5 * evalShaftScale(lanternU);
    const lanternX = lanternWallX + 0.36 * S;
    makeStrutBetween('lantern_bracket_top', [lanternWallX - 0.04 * S, lanternArmY, 0.06 * S], [lanternX + 0.05 * S, lanternArmY, 0.06 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_bracket_brace', [lanternWallX - 0.04 * S, lanternArmY - 0.28 * S, 0.06 * S], [lanternX - 0.08 * S, lanternArmY, 0.06 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternArmY, 0.06 * S], [lanternX, lanternArmY - 0.15 * S, 0.06 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternCap = makeMesh(
        'chimney_lantern_cap',
        makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.04 * S], [0.05 * S, 0.11 * S], [0, 0.14 * S]], 8),
        matIron
    );
    lanternCap.position.set(lanternX, lanternArmY - 0.24 * S, 0.06 * S);
    animGroup.add(lanternCap);

    const lanternCore = markNamedPart(makeMesh(
        'chimney_lantern_glow',
        makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.4),
        matEmber,
        false
    ));
    lanternCore.position.set(lanternX, lanternArmY - 0.34 * S, 0.06 * S);
    animGroup.add(lanternCore);

    const lanternBase = makeMesh('chimney_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternArmY - 0.46 * S, 0.06 * S);
    animGroup.add(lanternBase);

    // 9. Corbeled Top Cornice, Corbel Brackets & Sooted Flue Bore (top_down polish)
    const shaftTopW = L.shaftBotW * L.shaftTaper;
    const shaftTopD = L.shaftBotD * L.shaftTaper;
    const corniceLowW = shaftTopW + 0.18 * S;
    const corniceLowD = shaftTopD + 0.18 * S;
    const corniceHighW = shaftTopW + 0.36 * S;
    const corniceHighD = shaftTopD + 0.36 * S;

    const corniceLow = makeMesh('chimney_cornice_lower', bakeConvexEdgeHighlight(makeRoundedBox(corniceLowW, 0.16 * S, corniceLowD, 0.035 * S, 2, 2.5)), matTrim);
    corniceLow.position.set(0, L.shaftTopY + 0.05 * S, 0);
    animGroup.add(corniceLow);

    const corniceHigh = markNamedPart(makeMesh('chimney_cornice_upper', bakeConvexEdgeHighlight(makeRoundedBox(corniceHighW, 0.20 * S, corniceHighD, 0.04 * S, 2, 2.45)), matStone));
    corniceHigh.position.set(0, L.shaftTopY + 0.21 * S, 0);
    animGroup.add(corniceHigh);

    const corbelPts = [[0, 0], [0.14 * S, 0], [0.14 * S, 0.20 * S], [0, 0.20 * S], [0, 0.10 * S], [0.07 * S, 0.04 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.12 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.01 * S });
    for (const [ci, cx, cz, ry] of [
        [1, 0, shaftTopD * 0.5 - 0.02 * S, 0],
        [2, 0, -(shaftTopD * 0.5 - 0.02 * S), Math.PI],
        [3, shaftTopW * 0.5 - 0.02 * S, 0, Math.PI * 0.5],
        [4, -(shaftTopW * 0.5 - 0.02 * S), 0, -Math.PI * 0.5]
    ]) {
        const cb = makeMesh(`cornice_corbel_${ci}`, corbelGeo, matTrim);
        cb.position.set(cx, L.shaftTopY - 0.18 * S, cz);
        cb.rotation.y = ry;
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    const flueBore = makeMesh('chimney_flue_bore', makeRoundedBox(shaftTopW * 0.76, 0.08 * S, shaftTopD * 0.76, 0.02 * S, 1, 2.5), matSoot);
    flueBore.position.set(0, L.corniceTopY + 0.01 * S, 0);
    animGroup.add(flueBore);

    // 10. Parametric Top Crown (`capStyle`: 'pot_crown' | 'pitched_hood' | 'open_battlement')
    if (capStyle === 'pot_crown') {
        const potTallGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.12 * S], [0.16 * S, 0.52 * S],
            [0.21 * S, 0.62 * S], [0.19 * S, 0.72 * S], [0.13 * S, 0.72 * S],
            [0.12 * S, 0.60 * S], [0, 0.60 * S]
        ], 12);
        const potShortGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.16 * S, 0.10 * S], [0.13 * S, 0.40 * S],
            [0.17 * S, 0.48 * S], [0.15 * S, 0.56 * S], [0.10 * S, 0.56 * S],
            [0.09 * S, 0.46 * S], [0, 0.46 * S]
        ], 12);
        const potTall = markNamedPart(makeMesh('chimney_pot_tall', potTallGeo, matCap));
        potTall.position.set(-0.18 * S, L.corniceTopY - 0.02 * S, -0.06 * S);
        const potShort = markNamedPart(makeMesh('chimney_pot_short', potShortGeo, matCap));
        potShort.position.set(0.22 * S, L.corniceTopY - 0.02 * S, 0.10 * S);
        animGroup.add(potTall, potShort);

        const sparkCap = makeMesh(
            'chimney_spark_cap',
            makeLatheProfile([[0, 0], [0.22 * S, 0], [0.14 * S, 0.07 * S], [0, 0.12 * S]], 10),
            matIron
        );
        sparkCap.position.set(-0.18 * S, L.corniceTopY + 0.80 * S, -0.06 * S);
        animGroup.add(sparkCap);
        for (let si = 0; si < 3; si++) {
            const ang = (si / 3) * Math.PI * 2;
            const px = -0.18 * S + Math.cos(ang) * 0.16 * S;
            const pz = -0.06 * S + Math.sin(ang) * 0.16 * S;
            makeStrutBetween(`spark_cap_leg_${si + 1}`, [px, L.corniceTopY + 0.66 * S, pz], [px, L.corniceTopY + 0.82 * S, pz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
    } else if (capStyle === 'pitched_hood') {
        const pierH = 0.46 * S;
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, pierH, 0.20 * S, 0.025 * S, 1, 2.5));
        const pxOff = corniceHighW * 0.36;
        const pzOff = corniceHighD * 0.36;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pier = makeMesh(`hood_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matTrim);
                pier.position.set(sx * pxOff, L.corniceTopY + pierH * 0.5 - 0.03 * S, sz * pzOff);
                animGroup.add(pier);
            }
        }
        pierGeo.dispose();

        const hoodRoof = markNamedPart(makeMesh(
            'chimney_pitched_hood',
            makeFlaredRoof(corniceHighW + 0.26 * S, 0.52 * S, corniceHighD + 0.26 * S, 0.10 * S, 0.05 * S, { ridgeAxis: 'x' }),
            matCap
        ));
        hoodRoof.position.set(0, L.corniceTopY + pierH - 0.06 * S, 0);
        animGroup.add(hoodRoof);

        const hoodRidge = makeMesh('chimney_hood_ridge', bakeConvexEdgeHighlight(makeRoundedBox(corniceHighW + 0.32 * S, 0.12 * S, 0.14 * S, 0.03 * S, 1, 2.5)), matIron);
        hoodRidge.position.set(0, L.corniceTopY + pierH + 0.48 * S, 0);
        animGroup.add(hoodRidge);
    } else {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.38 * S, 0.24 * S, 0.03 * S, 1, 2.5));
        const mxOff = corniceHighW * 0.38;
        const mzOff = corniceHighD * 0.38;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`crown_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matTrim);
                m.position.set(sx * mxOff, L.corniceTopY + 0.16 * S, sz * mzOff);
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        const grateY = L.corniceTopY + 0.10 * S;
        const gSpanX = shaftTopW * 0.44;
        const gSpanZ = shaftTopD * 0.44;
        for (const off of [-0.16 * S, 0, 0.16 * S]) {
            makeStrutBetween(`flue_grate_x_${off.toFixed(2)}`, [-gSpanX, grateY, off], [gSpanX, grateY, off], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`flue_grate_z_${off.toFixed(2)}`, [off, grateY + 0.02 * S, -gSpanZ], [off, grateY + 0.02 * S, gSpanZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 11. Hero Asymmetric Attachments: Side Stepped Buttress, Iron Auxiliary Flue & Plinth Firewood Rack
    if (hasSideButtressAndFlue) {
        const butPts = [[0, 0], [0.56 * S, 0], [0.56 * S, 0.96 * S], [0.34 * S, 1.54 * S], [0.16 * S, 2.48 * S], [0, 2.48 * S]];
        const butGeo = makeBeveledExtrude(butPts, 0.56 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.025 * S });
        const buttress = markNamedPart(makeMesh('chimney_side_buttress', butGeo, matStone));
        buttress.position.set(-(L.baseW * 0.5 + 0.42 * S), L.plinthH - 0.02 * S, -0.18 * S);
        animGroup.add(buttress);

        const butCap = makeMesh('chimney_buttress_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.62 * S, 0.025 * S, 1, 2.5)), matTrim);
        butCap.position.set(-(L.baseW * 0.5 + 0.18 * S), L.plinthH + 1.56 * S, -0.18 * S);
        butCap.rotation.z = -0.34;
        animGroup.add(butCap);

        const rPipe = 0.095 * S;
        const flueStartX = L.baseW * 0.5 * evalBaseScale(L.baseY + 1.15 * S) - 0.06 * S;
        const flueMidX = L.shaftBotW * 0.5 + 0.34 * S;
        const flueTopX = L.shaftBotW * 0.5 * evalShaftScale(0.62) - 0.06 * S;
        const fluePts = [
            [flueStartX, L.baseY + 1.15 * S, -0.22 * S],
            [flueMidX, L.baseY + 1.24 * S, -0.22 * S],
            [flueMidX, L.shaftBotY + L.shaftH * 0.56, -0.22 * S],
            [flueTopX, L.shaftBotY + L.shaftH * 0.62, -0.22 * S]
        ];
        const auxFlue = markNamedPart(makeMesh('chimney_aux_iron_flue', makeTaperedTube(fluePts, [rPipe, rPipe, rPipe * 0.94, rPipe * 0.94], 16, 10), matIron));
        animGroup.add(auxFlue);

        for (const [ci, cy] of [L.shaftBotY + L.shaftH * 0.22, L.shaftBotY + L.shaftH * 0.48].entries()) {
            const wallX = L.shaftBotW * 0.5 * evalShaftScale((cy - L.shaftBotY) / L.shaftH);
            makeStrutBetween(`aux_flue_clamp_${ci + 1}`, [wallX - 0.04 * S, cy, -0.22 * S], [flueMidX + 0.02 * S, cy, -0.22 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        // Stacked Firewood Rack strictly clamped inside plinth footprint (+X front corner)
        const rackX = L.plinthW * 0.5 - 0.44 * S;
        const rackZ = L.plinthD * 0.5 - 0.46 * S;
        const rackBaseY = L.plinthH - 0.01 * S;
        for (const dz of [-0.22 * S, 0.22 * S]) {
            const post = makeMesh(`wood_rack_post_${dz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.065 * S, 0.54 * S, 0.065 * S, 0.014 * S, 1, 2.5), matIron);
            post.position.set(rackX, rackBaseY + 0.27 * S, rackZ + dz);
            animGroup.add(post);
        }
        makeStrutBetween('wood_rack_rail', [rackX, rackBaseY + 0.08 * S, rackZ - 0.22 * S], [rackX, rackBaseY + 0.08 * S, rackZ + 0.22 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const stackOffsets = [
            [-0.08 * S, 0.14 * S], [0.08 * S, 0.14 * S],
            [-0.12 * S, 0.26 * S], [0, 0.26 * S], [0.12 * S, 0.26 * S],
            [-0.06 * S, 0.38 * S], [0.06 * S, 0.38 * S]
        ];
        const firewoodGeo = makeTaperedTube([[0, 0, -0.21 * S], [0, 0.008 * S, 0], [0, 0, 0.21 * S]], [0.056 * S, 0.052 * S, 0.054 * S], 5, 7);
        for (const [fi, [dx, dy]] of stackOffsets.entries()) {
            const fw = makeMesh(`stacked_firewood_${fi + 1}`, firewoodGeo, matWood);
            fw.position.set(rackX + dx, rackBaseY + dy, rackZ);
            fw.rotation.set(0, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12);
            animGroup.add(fw);
        }
        firewoodGeo.dispose();
    }

    // 12. Grounded Moss / Grass Tufts (strictly inside plinth bounds)
    const mossGeo = makeSmoothBlob(0.22 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1, seed: 41 });
    const mossPlacements = [
        [-(L.plinthW * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, 1.0],
        [L.plinthW * 0.5 - 0.36 * S, -(L.plinthD * 0.5 - 0.34 * S), 0.9],
        [-(L.plinthW * 0.5 - 0.38 * S), -(L.plinthD * 0.5 - 0.36 * S), 0.85]
    ];
    for (const [mi, [mx, mz, msc]] of mossPlacements.entries()) {
        const tuft = makeMesh(`chimney_moss_tuft_${mi + 1}`, mossGeo, matMoss);
        tuft.position.set(mx, L.plinthH + 0.08 * S, mz);
        tuft.scale.setScalar(msc);
        animGroup.add(tuft);
    }
    mossGeo.dispose();

    // 13. Standard Building Sockets & Dual Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.baseD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [0, L.exhaustY, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addCollider({
        name: 'col_chimney_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseTopY + L.shoulderH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.48, (L.baseTopY + L.shoulderH) * 0.5, L.plinthD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_chimney_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.shaftBotY + L.topSocketY) * 0.5, 0],
        halfExtents: [(L.shaftBotW + 0.36 * S) * 0.5, (L.topSocketY - L.shaftBotY) * 0.5, (L.shaftBotD + 0.36 * S) * 0.5],
        layer: 'architecture'
    });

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