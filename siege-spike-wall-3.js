// Asset: siege_spike_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m Grid-Locked Defensive Palisade & Cheval-de-Frise)
// Rig: static_diorama | Pivot: bottom-center | Align: locked

export const meta = {
    id: 'siege_spike_wall',
    name: 'Siege Spike Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barrier', 'tiling_wall'],
    sceneTags: ['siege', 'spike', 'wall', 'palisade', 'barricade', 'fence', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_siege', options: ['ironwood_siege', 'charred_obsidian', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        spikeRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldPlating: { type: 'boolean', group: 'structure', default: true },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ironwood Siege Wall',
            values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 2.4, spikeRows: 2, hasShieldPlating: true, hasBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Palisade',
            values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 1.8, spikeRows: 1, hasShieldPlating: false, hasBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortress Wall',
            values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 3.0, spikeRows: 3, hasShieldPlating: true, hasBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'charred_obsidian', accentColor: '#FF6B1A', wallHeight: 2.6, spikeRows: 2, hasShieldPlating: true, hasBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Triple Spike',
            values: { colorway: 'nordic_pine', accentColor: '#00E5FF', wallHeight: 2.2, spikeRows: 3, hasShieldPlating: false, hasBrazier: true, nightMode: false }
        }
    },
    relatedAssets: ['siege_battering_ram', 'wooden_watchtower_post', 'spiked_barricade_gate', 'iron_fire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_siege', 'charred_obsidian', 'nordic_pine'], 'ironwood_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 3.0, 2.4);
    const spikeRows = clampInt(options.spikeRows, 1, 3, 2);
    const hasShieldPlating = options.hasShieldPlating !== undefined ? Boolean(options.hasShieldPlating) : true;
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, spikeRows, hasShieldPlating, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_siege: {
            stone: '#6E747E', wood: '#8B5E38', darkWood: '#5A3A22',
            iron: '#363C45', steel: '#B8C4D0', banner: '#A9323E', ember: '#FF8C24'
        },
        charred_obsidian: {
            stone: '#484D56', wood: '#4E433B', darkWood: '#2E2825',
            iron: '#252930', steel: '#9BA8B6', banner: '#7C2832', ember: '#FF6B1A'
        },
        nordic_pine: {
            stone: '#7C858C', wood: '#A87D4F', darkWood: '#6E4C2E',
            iron: '#3E4652', steel: '#C8D3DE', banner: '#2E5B88', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_siege;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        footingH: 0.12,
        footingD: 0.74,
        plinthH: 0.16,
        plinthD: 0.64,
        beamD: 0.30,
        beamH: 0.16,
        lowBeamY: 0.58,
        topBeamY: wallHeight - 0.56,
        walkwayY: Math.min(1.08, Math.max(0.76, wallHeight * 0.42)),
        walkwayD: 0.44,
        walkwayThick: 0.075,
        rLog: 0.112,
        rSpike: 0.044,
        spikeLen: 0.68,
        rRivet: 0.018,
        rBrazier: 0.135
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_siege_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.banner;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.56);
        ctx.quadraticCurveTo(w * 0.50, h * 0.92, w * 0.16, h * 0.56);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();

        ctx.fillStyle = '#F2E6D0';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.74);
        ctx.lineTo(w * 0.38, h * 0.50);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_siege;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_steel) matByName.mat_siege_steel.color.set(p.steel);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(eHex);
            setDayEmissive(matByName.mat_siege_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_siege_ember, eHex, 1.65);
        }
    });

    // 1. Stepped 2.0m Grid-Locked Stone Base (flat x = ±1.000 mating ends, non-overlapping tiers)
    const footingMesh = markNamedPart(makeMesh(
        'wall_stone_footing',
        makeRoundedBox(L.wallW, L.footingH, L.footingD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    footingMesh.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footingMesh);

    const plinthMesh = markNamedPart(makeMesh(
        'wall_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthMesh.position.set(0, L.footingH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Vertical Sharpened Palisade Logs (8 logs strictly inboard of |x| <= 0.96)
    const logCount = 8;
    const logBaseY = L.footingH + L.plinthH - 0.04;
    const logCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLog * 0.86, 0], [L.rLog * 0.74, 0.08], [L.rLog * 0.22, 0.22], [0, 0.26]
    ], 8));

    for (let i = 0; i < logCount; i++) {
        const lx = -0.84 + i * 0.24;
        const heightJitter = (i % 2 === 0 ? 0.06 : -0.05) + (rand() - 0.5) * 0.04;
        const logTotalH = (L.wallH - logBaseY) + heightJitter;
        const tipStart = Math.max(0.4, logTotalH - 0.34);

        const logGeo = makeLatheProfile([
            [0, 0],
            [L.rLog, 0],
            [L.rLog * 1.02, tipStart * 0.45],
            [L.rLog * 0.96, tipStart],
            [L.rLog * 0.72, tipStart + 0.14],
            [L.rLog * 0.18, logTotalH - 0.03],
            [0, logTotalH]
        ], 10);

        const logMesh = markNamedPart(makeMesh(`palisade_log_${i + 1}`, logGeo, i % 3 === 0 ? matDarkWood : matWood));
        logMesh.position.set(lx, logBaseY, (rand() - 0.5) * 0.014);
        logMesh.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI * 2, (rand() - 0.5) * 0.035);
        animGroup.add(logMesh);
        logGeo.dispose();

        if (i === 1 || i === 3 || i === 4 || i === 6) {
            const cap = makeMesh(`log_iron_tip_${i + 1}`, logCapGeo, matSteel);
            cap.position.set(lx, logBaseY + logTotalH - 0.24, 0);
            animGroup.add(cap);
        }
    }
    logCapGeo.dispose();

    // 3. Continuous 2.0m Structural Timber Crossbeams + Forged Iron Binding Straps & Rivets
    const beamGeo = makeRoundedBox(L.wallW, L.beamH, L.beamD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const lowBeam = markNamedPart(makeMesh('wall_crossbeam_low', beamGeo, matDarkWood));
    lowBeam.position.set(0, L.lowBeamY, 0);
    animGroup.add(lowBeam);

    const topBeam = markNamedPart(makeMesh('wall_crossbeam_top', beamGeo, matDarkWood));
    topBeam.position.set(0, L.topBeamY, 0);
    animGroup.add(topBeam);
    beamGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.beamH + 0.024, L.beamD + 0.028, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const strapXs = [-0.74, -0.24, 0.24, 0.74];
    for (let si = 0; si < strapXs.length; si++) {
        const sx = strapXs[si];
        for (const [bi, by] of [['low', L.lowBeamY], ['top', L.topBeamY]]) {
            const strap = makeMesh(`iron_strap_${bi}_${si + 1}`, strapGeo, matIron);
            strap.position.set(sx, by, 0);
            animGroup.add(strap);

            for (const fz of [-1, 1]) {
                const rivet = makeMesh(`strap_rivet_${bi}_${si + 1}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                rivet.position.set(sx, by, fz * (L.beamD * 0.5 + 0.014));
                animGroup.add(rivet);
            }
        }
    }
    strapGeo.dispose();

    // 4. Protruding Angled Siege Spikes (1, 2, or 3 rows controlled by spikeRows)
    const spikeShaftGeo = makeLatheProfile([
        [0, 0], [L.rSpike * 1.12, 0], [L.rSpike * 1.0, L.spikeLen * 0.35],
        [L.rSpike * 0.72, L.spikeLen * 0.68], [0, L.spikeLen * 0.72]
    ], 8);
    const spikeTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spikeLen * 0.62], [L.rSpike * 0.80, L.spikeLen * 0.66],
        [L.rSpike * 0.42, L.spikeLen * 0.86], [0, L.spikeLen]
    ], 8));
    const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02], [L.rSpike * 1.48, -0.02], [L.rSpike * 1.52, 0.04],
        [L.rSpike * 1.28, 0.08], [0, 0.08]
    ], 8));

    const rowSpecs = [
        { y: L.lowBeamY, rotX: 1.32, xs: [-0.74, -0.37, 0.0, 0.37, 0.74], lenScale: 1.08 },
        { y: (L.lowBeamY + L.topBeamY) * 0.5, rotX: 1.42, xs: [-0.56, -0.19, 0.19, 0.56], lenScale: 0.96 },
        { y: L.topBeamY, rotX: 1.06, xs: [-0.72, -0.36, 0.0, 0.36, 0.72], lenScale: 0.92 }
    ];

    for (let r = 0; r < spikeRows; r++) {
        const spec = rowSpecs[r];
        for (let si = 0; si < spec.xs.length; si++) {
            const sx = spec.xs[si];
            const spikeHost = markNamedPart(new THREE.Group());
            spikeHost.name = `siege_spike_r${r + 1}_${si + 1}`;
            spikeHost.position.set(sx, spec.y, 0.04);
            spikeHost.rotation.set(spec.rotX + (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, 0);

            const shaft = makeMesh(`spike_shaft_r${r + 1}_${si + 1}`, spikeShaftGeo, matWood);
            shaft.scale.set(1, spec.lenScale, 1);
            const tip = makeMesh(`spike_tip_r${r + 1}_${si + 1}`, spikeTipGeo, matSteel);
            tip.scale.set(1, spec.lenScale, 1);
            const collar = makeMesh(`spike_collar_r${r + 1}_${si + 1}`, spikeCollarGeo, matIron);
            collar.position.set(0, 0.10, 0);

            spikeHost.add(shaft, tip, collar);
            animGroup.add(spikeHost);
        }
    }
    spikeShaftGeo.dispose();
    spikeTipGeo.dispose();
    spikeCollarGeo.dispose();

    // 5. Optional Front Iron-Rimmed Pavise Shield Plating + Heraldic Decal
    if (hasShieldPlating) {
        const shieldW = 0.54;
        const shieldH = Math.min(0.86, Math.max(0.56, (L.topBeamY - L.lowBeamY) * 0.72));
        const shieldY = (L.lowBeamY + L.topBeamY) * 0.5;
        const shieldGeo = makeRoundedBox(shieldW, shieldH, 0.048, 0.012, 2, 2.5);
        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-shieldW * 0.52, -shieldH * 0.52], [shieldW * 0.52, -shieldH * 0.52],
            [shieldW * 0.52, shieldH * 0.52], [-shieldW * 0.52, shieldH * 0.52]
        ], 0.036, 0.008, {
            axis: 'z',
            cornerRadius: 0.016,
            holes: [[
                [-shieldW * 0.43, -shieldH * 0.43], [-shieldW * 0.43, shieldH * 0.43],
                [shieldW * 0.43, shieldH * 0.43], [shieldW * 0.43, -shieldH * 0.43]
            ]]
        }));
        const bossGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.056, 0.022], [0.022, 0.042], [0, 0.048]], 10);

        for (const [idx, sx] of [[1, -0.52], [2, 0.52]]) {
            const plate = markNamedPart(makeMesh(`pavise_shield_${idx}`, shieldGeo, matWood));
            plate.position.set(sx, shieldY, L.beamD * 0.5 + 0.006);
            animGroup.add(plate);

            const rim = makeMesh(`pavise_iron_rim_${idx}`, rimGeo, matIron);
            rim.position.set(sx, shieldY, L.beamD * 0.5 + 0.014);
            animGroup.add(rim);

            const boss = makeMesh(`pavise_steel_boss_${idx}`, bossGeo, matSteel);
            boss.position.set(sx, shieldY, L.beamD * 0.5 + 0.030);
            boss.rotation.x = Math.PI * 0.5;
            animGroup.add(boss);

            mountSurfaceDecal(`pavise_crest_decal_${idx}`, plate, matShieldDecal, [shieldW * 0.62, shieldH * 0.62], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
        shieldGeo.dispose();
        rimGeo.dispose();
        bossGeo.dispose();
    }

    // 6. Back-3/4 & Top-Down Fortress Detail: Defender's Catwalk Deck, A-Frame Buttresses & Ladder Cleats
    const catwalkZ = -0.34;
    const catwalkDeck = markNamedPart(makeMesh(
        'rear_catwalk_deck',
        makeRoundedBox(L.wallW, L.walkwayThick, L.walkwayD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWood
    ));
    catwalkDeck.position.set(0, L.walkwayY, catwalkZ);
    animGroup.add(catwalkDeck);

    const catwalkRail = makeMesh(
        'rear_catwalk_trim',
        makeRoundedBox(L.wallW, 0.055, 0.045, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkWood
    );
    catwalkRail.position.set(0, L.walkwayY - L.walkwayThick * 0.5 - 0.022, catwalkZ - L.walkwayD * 0.5 + 0.032);
    animGroup.add(catwalkRail);

    const buttressXs = [-0.74, 0.0, 0.74];
    const stakeGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.052, 0.28], [0.018, 0.36], [0, 0.38]], 8);
    for (let bi = 0; bi < buttressXs.length; bi++) {
        const bx = buttressXs[bi];
        makeStrutBetween(
            `rear_buttress_brace_${bi + 1}`,
            [bx, L.footingH + L.plinthH - 0.02, -0.26],
            [bx, L.topBeamY, -0.08],
            [0.052, 0.048], matDarkWood, { embed: 0.03, parent: animGroup }
        );
        makeStrutBetween(
            `catwalk_support_post_${bi + 1}`,
            [bx, L.footingH + L.plinthH - 0.02, catwalkZ - 0.14],
            [bx, L.walkwayY, catwalkZ - 0.14],
            [0.048, 0.048], matDarkWood, { embed: 0.03, parent: animGroup }
        );
        makeStrutBetween(
            `catwalk_knee_brace_${bi + 1}`,
            [bx, L.walkwayY - 0.38, -0.06],
            [bx, L.walkwayY - 0.02, catwalkZ - 0.12],
            [0.038, 0.038], matWood, { embed: 0.025, parent: animGroup }
        );

        const stake = makeMesh(`rear_anchor_stake_${bi + 1}`, stakeGeo, matWood);
        stake.position.set(bx, L.footingH + L.plinthH - 0.04, -0.28);
        stake.rotation.x = -0.22;
        animGroup.add(stake);
    }
    stakeGeo.dispose();

    // Diagonal rear X-bracing between left & center posts
    makeStrutBetween('rear_xbrace_1', [-0.72, L.footingH + 0.18, -0.46], [-0.02, L.walkwayY - 0.06, -0.46], 0.026, matWood, { embed: 0.02, parent: animGroup });
    makeStrutBetween('rear_xbrace_2', [-0.02, L.footingH + 0.18, -0.46], [-0.72, L.walkwayY - 0.06, -0.46], 0.026, matWood, { embed: 0.02, parent: animGroup });

    // Rear wooden climb ladder on right bay
    const ladderRailGeo = makeRoundedBox(0.042, L.walkwayY + 0.06, 0.042, 0.008, 1, 2.4);
    for (const [li, lx] of [['l', 0.22], ['r', 0.56]]) {
        const rail = makeMesh(`rear_ladder_rail_${li}`, ladderRailGeo, matDarkWood);
        rail.position.set(lx, (L.walkwayY + 0.06) * 0.5, catwalkZ - L.walkwayD * 0.5 - 0.04);
        rail.rotation.x = 0.14;
        animGroup.add(rail);
    }
    ladderRailGeo.dispose();

    const rungGeo = makeRoundedBox(0.36, 0.034, 0.036, 0.008, 1, 2.4);
    const rungCount = 3;
    for (let ri = 0; ri < rungCount; ri++) {
        const frac = (ri + 1) / (rungCount + 1);
        const ry = L.footingH + frac * (L.walkwayY - L.footingH);
        const rz = (catwalkZ - L.walkwayD * 0.5 - 0.05) + (ry - L.walkwayY * 0.5) * 0.14;
        const rung = makeMesh(`rear_ladder_rung_${ri + 1}`, rungGeo, matWood);
        rung.position.set(0.39, ry, rz);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // Small war-banner pennant on rear-right parapet post (asymmetric storytelling accent)
    const bannerPole = makeMesh('parapet_pennant_pole', makeLatheProfile([[0, 0], [0.022, 0], [0.018, 0.58], [0, 0.62]], 8), matIron);
    bannerPole.position.set(0.76, L.topBeamY - 0.06, -0.14);
    animGroup.add(bannerPole);

    const pennantGeo = makeBeveledExtrude([
        [0, 0.16], [0.28, 0.08], [0.22, 0.0], [0.28, -0.08], [0, -0.16]
    ], 0.016, 0.004, { axis: 'z', cornerRadius: 0.006 });
    const pennant = markNamedPart(makeMesh('parapet_war_pennant', pennantGeo, matBanner));
    pennant.position.set(0.76, L.topBeamY + 0.34, -0.14);
    pennant.rotation.y = Math.PI * 0.86;
    animGroup.add(pennant);
    pennantGeo.dispose();

    // 7. Optional Corner Parapet Iron Fire Brazier (kept strictly inboard |x| <= 0.92)
    if (hasBrazier) {
        const bx = -0.76;
        const by = L.wallH - 0.16;
        const bz = -0.02;

        makeStrutBetween('brazier_mount_arm', [bx, by - 0.24, -0.06], [bx, by - 0.02, bz], 0.030, matIron, { embed: 0.03, parent: animGroup });

        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.08], [L.rBrazier * 0.45, -0.08], [L.rBrazier * 0.92, 0.02],
            [L.rBrazier, 0.12], [L.rBrazier * 0.86, 0.12], [L.rBrazier * 0.72, 0.02], [0, 0.01]
        ], 10));
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(bx, by, bz);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(L.rBrazier * 0.56, 0));
        const emberCore = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        emberCore.position.set(bx, by + 0.09, bz);
        emberCore.scale.set(1.15, 0.72, 1.15);
        animGroup.add(emberCore);
        emberGeo.dispose();
    }

    rivetGeo.dispose();

    // 8. Standard 2.0m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 0.62], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });

    addCollider({
        name: 'col_wall_core', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, 0.22], layer: 'architecture'
    });
    addCollider({
        name: 'col_spike_zone', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.44, 0.40], halfExtents: [0.92, L.wallH * 0.36, 0.28], layer: 'architecture'
    });
    addCollider({
        name: 'col_catwalk_deck', type: 'box', parentNode: animGroup,
        center: [0, L.walkwayY * 0.5, -0.34], halfExtents: [1.0, L.walkwayY * 0.5, 0.22], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}