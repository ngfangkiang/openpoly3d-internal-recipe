// Asset: modular_wooden_mine_tunnel | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m X-axis seamless tiling) | Rig: static_diorama
// Blueprint: Timber-braced mine gallery with continuous X-mating floor/lagging/rails, iron gussets, lantern & hazard stencil.

export const meta = {
    id: 'modular_wooden_mine_tunnel',
    name: 'Modular Wooden Mine Tunnel',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tunnel_passage', 'minecart_track', 'tiling_wall'],
    sceneTags: ['mine', 'tunnel', 'wooden', 'cave', 'modular', 'timber', 'rails', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_timber', options: ['pine_timber', 'charred_coal', 'copper_shaft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        timberDensity: { type: 'select', group: 'structure', default: 'standard', options: ['standard', 'reinforced'] },
        hasRails: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Timber Mine Gallery',
            values: { colorway: 'pine_timber', accentColor: '', wallHeight: 2.8, timberDensity: 'standard', hasRails: true, hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Drift',
            values: { colorway: 'pine_timber', accentColor: '', wallHeight: 2.4, timberDensity: 'standard', hasRails: false, hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Reinforced Deep Shaft',
            values: { colorway: 'copper_shaft', accentColor: '', wallHeight: 3.2, timberDensity: 'reinforced', hasRails: true, hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Shift',
            values: { colorway: 'charred_coal', accentColor: '#FF9E2C', wallHeight: 2.8, timberDensity: 'reinforced', hasRails: true, hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Copper Ore Haulway',
            values: { colorway: 'copper_shaft', accentColor: '#00E5FF', wallHeight: 3.0, timberDensity: 'standard', hasRails: true, hasLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_minecart_loaded', 'ore_vein_crystal_cluster', 'wooden_mine_tunnel_junction', 'miners_pickaxe_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_timber', 'charred_coal', 'copper_shaft'], 'pine_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const timberDensity = pick(options.timberDensity, ['standard', 'reinforced'], 'standard');
    const hasRails = options.hasRails !== undefined ? Boolean(options.hasRails) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, timberDensity, hasRails, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pine_timber: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            rock: '#686E78',
            floor: '#58534E',
            iron: '#3A414A',
            brass: '#D4A24C',
            ore: '#C99846',
            flame: '#FF9E2C'
        },
        charred_coal: {
            woodMain: '#634A36',
            woodDark: '#3E2D20',
            rock: '#474D56',
            floor: '#3A3B3F',
            iron: '#2C3138',
            brass: '#B8893D',
            ore: '#505B68',
            flame: '#FF9E2C'
        },
        copper_shaft: {
            woodMain: '#8A5A3A',
            woodDark: '#593622',
            rock: '#7B6458',
            floor: '#665246',
            iron: '#3C464D',
            brass: '#C98A4B',
            ore: '#47A88E',
            flame: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_timber;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        segW: 2.0,
        wallH: wallHeight,
        tunnelD: 2.16,
        floorH: 0.10,
        bermZ: 0.92,
        bermD: 0.28,
        bermH: 0.36,
        postZ: 0.76,
        postW: 0.16,
        postD: 0.16,
        capBeamY: wallHeight - 0.32,
        capBeamW: 0.18,
        capBeamH: 0.18,
        capBeamD: 1.84,
        railGaugeHalf: 0.34,
        sleeperY: 0.12,
        railY: 0.172,
        lanternX: 0.64,
        lanternZ: 0.52,
        isReinforced: timberDensity === 'reinforced' ? 1 : 0
    });

    const matWoodMain = makeMat('mat_mine_wood_main', 'wood_natural', {
        color: pal.woodMain,
        roughness: 0.74,
        metalness: 0.03,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_mine_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.03,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_mine_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matFloor = makeMat('mat_mine_floor', 'stone_mineral', {
        color: pal.floor,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matOre = makeMat('mat_mine_ore', 'stone_mineral', {
        color: pal.ore,
        roughness: 0.42,
        metalness: 0.34,
        hdrMetalness: 0.58
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_mine_lantern_glass', 'glass_clear', {
        color: '#FFF2D6',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matFlame = makeMat('mat_mine_lantern_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_mine_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2622';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A93C';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#24201C';
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#E5A93C';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 20);
            ctx.lineTo(sx + 20, 20);
            ctx.lineTo(sx + 4, 46);
            ctx.lineTo(sx - 16, 46);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F7EAD2';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT 04', w * 0.5, h * 0.58, w - 64);
        ctx.fillStyle = '#E5A93C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('TIMBER ZONE · 2M', w * 0.5, h * 0.80, w - 64);
    }, {
        width: 512,
        height: 256,
        roughness: 0.62,
        metalness: 0.04,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_timber;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_mine_wood_main) matByName.mat_mine_wood_main.color.set(p.woodMain);
        if (matByName.mat_mine_wood_dark) matByName.mat_mine_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mine_rock) matByName.mat_mine_rock.color.set(p.rock);
        if (matByName.mat_mine_floor) matByName.mat_mine_floor.color.set(p.floor);
        if (matByName.mat_mine_ore) matByName.mat_mine_ore.color.set(p.ore);
        if (matByName.mat_mine_iron) matByName.mat_mine_iron.color.set(p.iron);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_mine_lantern_flame) {
            matByName.mat_mine_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_mine_lantern_flame, f, 0.38);
            setNightEmissive(matByName.mat_mine_lantern_flame, f, 1.65);
        }
    });

    // 1. Seamless 2.000m Floor Slab & Side Retaining Berms
    const floorGeo = makeRoundedBox(L.segW, L.floorH, L.tunnelD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const floorMesh = markNamedPart(makeMesh('tunnel_floor_slab', floorGeo, matFloor));
    floorMesh.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorMesh);
    floorGeo.dispose();

    const bermGeo = makeRoundedBox(L.segW, L.bermH, L.bermD, 0.022, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const curbGeo = makeRoundedBox(L.segW, 0.14, 0.10, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const berm = markNamedPart(makeMesh(`tunnel_rock_berm_${tag}`, bermGeo, matRock));
        berm.position.set(0, L.floorH - 0.02 + L.bermH * 0.5, sgn * L.bermZ);
        animGroup.add(berm);

        const curb = makeMesh(`tunnel_timber_curb_${tag}`, curbGeo, matWoodDark);
        curb.position.set(0, L.floorH - 0.02 + L.bermH + 0.05, sgn * (L.postZ + 0.08));
        animGroup.add(curb);
    }
    bermGeo.dispose();
    curbGeo.dispose();

    // 2. Side Wall Horizontal Lagging Planks (Continuous X-Mating)
    const sideLagHeights = [L.capBeamY * 0.42, L.capBeamY * 0.72];
    const sideLagGeo = makeRoundedBox(L.segW, 0.22, 0.06, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        for (let i = 0; i < sideLagHeights.length; i++) {
            const plank = makeMesh(`side_lagging_${tag}_${i + 1}`, sideLagGeo, i === 0 ? matWoodMain : matWoodDark);
            plank.position.set(0, sideLagHeights[i], sgn * (L.postZ + 0.095));
            animGroup.add(plank);
        }
    }
    sideLagGeo.dispose();

    // 3. Heavy Timber Support Bents (Posts, Stone Shoes, Cap Beams, Knee Braces, Iron Gussets)
    const bentXs = L.isReinforced ? [-0.66, 0.0, 0.66] : [-0.64, 0.64];
    const postH = L.capBeamY - 0.14;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016, 2, 2.4));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.18, 0.21, 0.018, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capBeamW, L.capBeamH, L.capBeamD, 0.018, 2, 2.4));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.14, 0.22, 0.010, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.23, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (let bi = 0; bi < bentXs.length; bi++) {
        const bx = bentXs[bi];
        const bTag = `b${bi + 1}`;

        const capBeam = markNamedPart(makeMesh(`timber_cap_${bTag}`, capGeo, matWoodMain));
        capBeam.position.set(bx, L.capBeamY + 0.08, 0);
        animGroup.add(capBeam);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'f' : 'r';
            const shoe = makeMesh(`post_shoe_${bTag}_${sTag}`, shoeGeo, matRock);
            shoe.position.set(bx, L.floorH - 0.02 + 0.09, sgn * L.postZ);
            animGroup.add(shoe);

            const post = markNamedPart(makeMesh(`timber_post_${bTag}_${sTag}`, postGeo, matWoodMain));
            post.position.set(bx, 0.16 + postH * 0.5, sgn * L.postZ);
            animGroup.add(post);

            const brace = makeStrutBetween(
                `knee_brace_${bTag}_${sTag}`,
                [bx, L.capBeamY - 0.48, sgn * (L.postZ - 0.02)],
                [bx, L.capBeamY + 0.02, sgn * (L.postZ - 0.42)],
                0.048,
                matWoodDark,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            brace.userData.aoOccluder = true;

            const gusset = makeMesh(`iron_gusset_${bTag}_${sTag}`, gussetGeo, matIron);
            gusset.position.set(bx, L.capBeamY + 0.02, sgn * L.postZ);
            animGroup.add(gusset);

            const bolt = makeMesh(`gusset_bolt_${bTag}_${sTag}`, boltGeo, matBrass);
            bolt.position.set(bx, L.capBeamY + 0.02, sgn * L.postZ);
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    capGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    // 4. Overhead Longitudinal Stringers & Roof Lagging Deck (Seamless 2.000m X-Mating)
    const stringerGeo = makeRoundedBox(L.segW, 0.10, 0.12, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const stringerZs = [-0.66, 0.0, 0.66];
    for (let si = 0; si < stringerZs.length; si++) {
        const str = markNamedPart(makeMesh(`roof_stringer_${si + 1}`, stringerGeo, matWoodDark));
        str.position.set(0, L.capBeamY + 0.21, stringerZs[si]);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const roofPlankGeo = makeRoundedBox(L.segW, 0.06, 0.36, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const roofPlankZs = [-0.66, -0.22, 0.22, 0.66];
    for (let pi = 0; pi < roofPlankZs.length; pi++) {
        const rp = makeMesh(`roof_lagging_plank_${pi + 1}`, roofPlankGeo, pi % 2 === 0 ? matWoodMain : matWoodDark);
        rp.position.set(0, L.capBeamY + 0.285, roofPlankZs[pi]);
        animGroup.add(rp);
    }
    roofPlankGeo.dispose();

    // 5. Top-Down Overburden Rocks & Side Berm Ore Chunks (Strictly Inset |x| <= 0.86m)
    const rockSpecs = [
        { name: 'roof_boulder_1', pos: [-0.42, L.wallH + 0.04, -0.34], r: 0.18, sx: 1.45, sy: 0.55, sz: 1.15, ore: false },
        { name: 'roof_boulder_2', pos: [0.36, L.wallH + 0.03, 0.28], r: 0.16, sx: 1.35, sy: 0.52, sz: 1.20, ore: false },
        { name: 'roof_boulder_3', pos: [-0.14, L.wallH + 0.02, 0.44], r: 0.14, sx: 1.25, sy: 0.48, sz: 1.05, ore: true },
        { name: 'roof_boulder_4', pos: [0.54, L.wallH + 0.02, -0.42], r: 0.13, sx: 1.20, sy: 0.46, sz: 1.10, ore: false },
        { name: 'berm_rock_1', pos: [-0.32, L.floorH + 0.09, -0.74], r: 0.11, sx: 1.30, sy: 0.80, sz: 1.00, ore: true },
        { name: 'berm_rock_2', pos: [0.24, L.floorH + 0.08, -0.76], r: 0.09, sx: 1.15, sy: 0.72, sz: 0.95, ore: false },
        { name: 'berm_rock_3', pos: [-0.18, L.floorH + 0.08, 0.76], r: 0.10, sx: 1.20, sy: 0.75, sz: 0.92, ore: false },
        { name: 'berm_rock_4', pos: [0.34, L.floorH + 0.07, 0.78], r: 0.085, sx: 1.10, sy: 0.70, sz: 0.88, ore: true }
    ];
    for (const rk of rockSpecs) {
        const g = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rk.r, 1)));
        g.scale(rk.sx, rk.sy, rk.sz);
        const m = makeMesh(rk.name, g, rk.ore ? matOre : matRock);
        m.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.20);
        animGroup.add(m);
        g.dispose();
    }

    // 6. Optional Minecart Rail Track (Sleepers, Continuous X-Mating Steel Rails, Tie Plates)
    if (hasRails) {
        const sleeperXs = [-0.80, -0.48, -0.16, 0.16, 0.48, 0.80];
        const sleeperGeo = makeRoundedBox(0.11, 0.06, 1.04, 0.010, 1, 2.5);
        const plateGeo = makeRoundedBox(0.13, 0.016, 0.085, 0.004, 1, 2.6);
        for (let i = 0; i < sleeperXs.length; i++) {
            const sl = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matWoodDark);
            sl.position.set(sleeperXs[i], L.sleeperY, 0);
            sl.rotation.y = (rand() - 0.5) * 0.03;
            animGroup.add(sl);

            if (i % 2 === 0) {
                for (const sgn of [-1, 1]) {
                    const pl = makeMesh(`rail_plate_${i + 1}_${sgn > 0 ? 'f' : 'r'}`, plateGeo, matIron);
                    pl.position.set(sleeperXs[i], L.sleeperY + 0.032, sgn * L.railGaugeHalf);
                    animGroup.add(pl);
                }
            }
        }
        sleeperGeo.dispose();
        plateGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.segW, 0.052, 0.048, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }));
        for (const sgn of [-1, 1]) {
            const rail = markNamedPart(makeMesh(`minecart_rail_${sgn > 0 ? 'front' : 'back'}`, railGeo, matIron));
            rail.position.set(0, L.railY, sgn * L.railGaugeHalf);
            animGroup.add(rail);
        }
        railGeo.dispose();
    }

    // 7. Optional Hanging Oil Lantern, Sector Sign Decal & Asymmetric Timber Cribbing Prop
    if (hasLantern) {
        const hookBracket = makeStrutBetween(
            'lantern_hook_arm',
            [L.lanternX, L.capBeamY + 0.04, L.lanternZ + 0.16],
            [L.lanternX, L.capBeamY - 0.16, L.lanternZ],
            0.016,
            matIron,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        hookBracket.userData.aoOccluder = false;

        const lanternTopY = L.capBeamY - 0.15;
        const capLathe = makeLatheProfile([
            [0, 0.06], [0.025, 0.055], [0.075, 0.015], [0.088, 0.0], [0, 0.0]
        ], 12);
        const lCap = markNamedPart(makeMesh('lantern_hood_cap', capLathe, matBrass));
        lCap.position.set(L.lanternX, lanternTopY - 0.05, L.lanternZ);
        animGroup.add(lCap);
        capLathe.dispose();

        const globeLathe = makeLatheProfile([
            [0, 0.13], [0.058, 0.125], [0.068, 0.065], [0.056, 0.005], [0, 0.0]
        ], 12);
        const lGlobe = makeMesh('lantern_glass_globe', globeLathe, matGlass, false);
        lGlobe.position.set(L.lanternX, lanternTopY - 0.175, L.lanternZ);
        animGroup.add(lGlobe);
        globeLathe.dispose();

        const wickGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        wickGeo.scale(0.85, 1.35, 0.85);
        const lFlame = markNamedPart(makeMesh('lantern_flame_core', wickGeo, matFlame, false));
        lFlame.position.set(L.lanternX, lanternTopY - 0.115, L.lanternZ);
        animGroup.add(lFlame);
        wickGeo.dispose();

        const baseLathe = makeLatheProfile([
            [0, 0.055], [0.072, 0.052], [0.084, 0.015], [0.074, 0.0], [0, 0.0]
        ], 12);
        const lBase = makeMesh('lantern_oil_base', baseLathe, matBrass);
        lBase.position.set(L.lanternX, lanternTopY - 0.225, L.lanternZ);
        animGroup.add(lBase);
        baseLathe.dispose();

        const signBoard = markNamedPart(makeMesh('mine_sector_sign', makeRoundedBox(0.42, 0.19, 0.032, 0.008, 1, 2.6), matWoodDark));
        signBoard.position.set(0.46, L.capBeamY + 0.08, L.capBeamD * 0.5 + 0.010);
        animGroup.add(signBoard);
        mountSurfaceDecal('mine_sign_decal', signBoard, matSignDecal, [0.38, 0.16], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const wedgeGeo = makeRoundedBox(0.28, 0.09, 0.12, 0.010, 1, 2.4);
        const wedge1 = makeMesh('spare_timber_wedge_1', wedgeGeo, matWoodMain);
        wedge1.position.set(-0.22, L.floorH - 0.012 + 0.045, -0.64);
        wedge1.rotation.y = 0.18;
        const wedge2 = makeMesh('spare_timber_wedge_2', wedgeGeo, matWoodDark);
        wedge2.position.set(-0.20, L.floorH - 0.012 + 0.125, -0.66);
        wedge2.rotation.y = -0.12;
        animGroup.add(wedge1, wedge2);
        wedgeGeo.dispose();
    }

    // 8. Standard Modular 2m Snap Sockets & Hollow Tunnel Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, 1.45, -L.postZ + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tunnel_floor',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0],
        halfExtents: [1.0, L.floorH * 0.5, L.tunnelD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_wall_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, -0.88],
        halfExtents: [1.0, L.wallH * 0.5, 0.18],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_wall_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0.88],
        halfExtents: [1.0, L.wallH * 0.5, 0.18],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.capBeamY + 0.18, 0],
        halfExtents: [1.0, 0.18, L.capBeamD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}