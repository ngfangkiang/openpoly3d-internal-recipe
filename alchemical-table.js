// Asset: alchemical_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated apothecary workbench with sliding reagent drawer, hinged cabinet, alembic rack, and etched transmutation circle.

export const meta = {
    id: 'alchemical_table',
    name: 'Alchemical Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement', 'crafting_alchemy'],
    sceneTags: ['alchemy', 'table', 'workbench', 'desk', 'furniture', 'interior', 'fantasy', 'potions', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'obsidian_arcane', 'birch_herbalist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasAlembicRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Master Alchemist Bench',
            values: { colorway: 'oak_brass', accentColor: '', widthSpan: 1.45, hasAlembicRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Herbalist Desk',
            values: { colorway: 'birch_herbalist', accentColor: '', widthSpan: 1.20, hasAlembicRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Arcane Lab Open',
            values: { colorway: 'obsidian_arcane', accentColor: '', widthSpan: 1.70, hasAlembicRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Distillation',
            values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', widthSpan: 1.50, hasAlembicRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Apothecary Table',
            values: { colorway: 'birch_herbalist', accentColor: '#FF3B6B', widthSpan: 1.40, hasAlembicRack: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['apothecary_cabinet', 'arcane_bookshelf', 'alchemist_stool', 'potion_brewing_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'obsidian_arcane', 'birch_herbalist'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasAlembicRack = options.hasAlembicRack !== undefined ? Boolean(options.hasAlembicRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAlembicRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_brass: {
            wood: '#8A5B36', woodDark: '#5C3A20', iron: '#353C46', brass: '#D4A24C',
            stone: '#6D7480', leather: '#6E2F38', parchment: '#EFE2C6',
            glass: '#A4DCF5', elixir: '#28E0A8', elixirAlt: '#FF9E2C', rune: '#FFD166'
        },
        obsidian_arcane: {
            wood: '#463E4F', woodDark: '#2C2634', iron: '#2A2F3A', brass: '#C79B52',
            stone: '#525866', leather: '#3B2854', parchment: '#E6DBC5',
            glass: '#9EC8F5', elixir: '#00E5FF', elixirAlt: '#FF3B6B', rune: '#00E5FF'
        },
        birch_herbalist: {
            wood: '#C59E6E', woodDark: '#8A663F', iron: '#434B54', brass: '#C99B49',
            stone: '#808790', leather: '#3B6E52', parchment: '#F5EBD6',
            glass: '#B8E8F5', elixir: '#56C85A', elixirAlt: '#FFB347', rune: '#A8F07A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.elixir);
    const runeHex = resolveHex(accentColor, pal.rune);
    const sm = roleProfile.smoothness || 2.4;

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.74 * S;
    const topThick = 0.058 * S;
    const apronH = 0.145 * S;
    const cabW = 0.36 * S;
    const cabH = 0.51 * S;
    const cabD = 0.56 * S;
    const drawerW = 0.44 * S;
    const drawerH = 0.115 * S;
    const drawerD = 0.54 * S;

    const L = strictLayout({
        S,
        deskW,
        deskH,
        deskD,
        topThick,
        apronH,
        legH: deskH - topThick + 0.016 * S,
        legInsetX: deskW * 0.5 - 0.085 * S,
        legInsetZ: deskD * 0.5 - 0.085 * S,
        stretcherY: 0.14 * S,
        cabW,
        cabH,
        cabD,
        cabX: deskW * 0.5 - 0.085 * S - cabW * 0.5 + 0.01 * S,
        cabY: 0.14 * S + cabH * 0.5 + 0.015 * S,
        cabFrontZ: cabD * 0.5,
        drawerW,
        drawerH,
        drawerD,
        drawerX: -deskW * 0.5 + 0.13 * S + drawerW * 0.5,
        drawerY: deskH - topThick - apronH * 0.5 + 0.004 * S,
        drawerStroke: 0.30 * S,
        rackH: 0.42 * S,
        shelfY: deskH + 0.33 * S,
        shelfD: 0.18 * S,
        rackZ: -deskD * 0.5 + 0.105 * S
    });

    const matWood = makeMat('mat_alch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_alch_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_alch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_alch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_alch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matLeather = makeMat('mat_alch_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_alch_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.86, metalness: 0.0
    });
    const matCork = makeMat('mat_alch_cork', 'wood_natural', {
        color: '#B88D5E', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matGlass = makeMat('mat_alch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matElixir = makeMat('mat_alch_elixir', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matElixirAlt = makeMat('mat_alch_elixir_alt', 'emissive_core', {
        color: pal.elixirAlt, roughness: 0.14, metalness: 0.05,
        emissive: pal.elixirAlt, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: pal.elixirAlt, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.elixirAlt, nightEmissiveIntensity: 1.15
    });

    const matRuneDecal = makeCanvasDecal('mat_alch_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.strokeStyle = '#E8C56E';
        ctx.fillStyle = '#E8C56E';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a1 = (i * Math.PI) / 3 - Math.PI * 0.5;
            const a2 = ((i + 2) * Math.PI) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a1) * r * 0.84, cy + Math.sin(a1) * r * 0.84);
            ctx.lineTo(cx + Math.cos(a2) * r * 0.84, cy + Math.sin(a2) * r * 0.84);
            ctx.stroke();
            const gx = cx + Math.cos(a1) * r * 0.92;
            const gy = cy + Math.sin(a1) * r * 0.92;
            ctx.beginPath();
            ctx.arc(gx, gy, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IGNIS · AQUA', cx, cy, r * 0.72);
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.25,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.05 : 0.08,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matGrimoireDecal = makeCanvasDecal('mat_alch_grimoire_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2E5C9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6A472A';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 10);
        ctx.lineTo(w * 0.5, h - 10);
        ctx.stroke();
        ctx.strokeStyle = '#8F3232';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.38, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.24);
        ctx.lineTo(w * 0.15, h * 0.46);
        ctx.lineTo(w * 0.37, h * 0.46);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#3B281A';
        ctx.font = 'bold 16px Georgia, serif';
        ctx.fillText('ELIXIR VITAE', w * 0.56, h * 0.20, w * 0.38);
        for (let row = 0; row < 7; row++) {
            ctx.fillRect(w * 0.56, h * (0.28 + row * 0.085), w * (0.34 - (row % 3) * 0.05), 4);
        }
        for (let row = 0; row < 3; row++) {
            ctx.fillRect(w * 0.11, h * (0.62 + row * 0.09), w * 0.30, 4);
        }
    }, { size: 256, transparent: false, roughness: 0.86, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.elixir);
        const rC = rHex(applied.accentColor, p.rune);
        if (matByName.mat_alch_wood) matByName.mat_alch_wood.color.set(p.wood);
        if (matByName.mat_alch_wood_dark) matByName.mat_alch_wood_dark.color.set(p.woodDark);
        if (matByName.mat_alch_iron) matByName.mat_alch_iron.color.set(p.iron);
        if (matByName.mat_alch_brass) matByName.mat_alch_brass.color.set(p.brass);
        if (matByName.mat_alch_stone) matByName.mat_alch_stone.color.set(p.stone);
        if (matByName.mat_alch_leather) matByName.mat_alch_leather.color.set(p.leather);
        if (matByName.mat_alch_parchment) matByName.mat_alch_parchment.color.set(p.parchment);
        if (matByName.mat_alch_glass) matByName.mat_alch_glass.color.set(p.glass);
        if (matByName.mat_alch_elixir) {
            matByName.mat_alch_elixir.color.set(g);
            setDayEmissive(matByName.mat_alch_elixir, g, 0.30);
            setNightEmissive(matByName.mat_alch_elixir, g, 1.55);
        }
        if (matByName.mat_alch_elixir_alt) {
            matByName.mat_alch_elixir_alt.color.set(p.elixirAlt);
            setDayEmissive(matByName.mat_alch_elixir_alt, p.elixirAlt, 0.20);
            setNightEmissive(matByName.mat_alch_elixir_alt, p.elixirAlt, 1.15);
        }
        if (matByName.mat_alch_rune_decal) {
            setDayEmissive(matByName.mat_alch_rune_decal, rC, 0.08);
            setNightEmissive(matByName.mat_alch_rune_decal, rC, 1.05);
        }
    });

    // ---- 1. Primary Tabletop, Corner Brackets & Etched Rune Circle ----
    const tableBodyNodes = [];
    const topMesh = markNamedPart(makeMesh(
        'alch_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, sm)),
        matWood
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);
    tableBodyNodes.push(topMesh);

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(
                `alch_corner_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.012 * S, 0.088 * S, 0.008 * S, 1, 2.5)),
                matIron
            );
            brk.position.set(sx * (L.deskW * 0.5 - 0.036 * S), L.deskH - L.topThick * 0.5, sz * (L.deskD * 0.5 - 0.036 * S));
            animGroup.add(brk);
            const riv = makeMesh(`alch_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.deskW * 0.5 - 0.020 * S), L.deskH + 0.008 * S, sz * (L.deskD * 0.5 - 0.020 * S));
            animGroup.add(riv);
        }
    }

    mountSurfaceDecal('alch_rune_decal', topMesh, matRuneDecal, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [-0.03 * S, -0.04 * S]
    });

    // ---- 2. Aprons, Rear Wainscoting & Turned Legs with Stretchers ----
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const apronBack = markNamedPart(makeMesh(
        'alch_apron_back',
        makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.deskD * 0.5 + 0.068 * S);
    animGroup.add(apronBack);

    // Rear iron tool rail + hanging alchemy tongs on -Z so BACK 3/4 is richly detailed
    const rearRail = makeStrutBetween(
        'alch_rear_tool_rail',
        [-L.deskW * 0.34, apronY - 0.015 * S, -L.deskD * 0.5 + 0.036 * S],
        [L.deskW * 0.34, apronY - 0.015 * S, -L.deskD * 0.5 + 0.036 * S],
        0.009 * S, matBrass, { parent: animGroup, embed: 0.01 * S }
    );
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `alch_rear_rail_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.deskW * 0.32, apronY - 0.015 * S, -L.deskD * 0.5 + 0.066 * S],
            [sx * L.deskW * 0.32, apronY - 0.015 * S, -L.deskD * 0.5 + 0.034 * S],
            0.008 * S, matIron, { parent: animGroup }
        );
    }
    const rearTongsA = makeStrutBetween(
        'alch_rear_tongs_a',
        [-0.12 * S, apronY - 0.02 * S, -L.deskD * 0.5 + 0.032 * S],
        [-0.145 * S, apronY - 0.24 * S, -L.deskD * 0.5 + 0.028 * S],
        0.007 * S, matIron, { parent: animGroup }
    );
    const rearTongsB = makeStrutBetween(
        'alch_rear_tongs_b',
        [-0.12 * S, apronY - 0.02 * S, -L.deskD * 0.5 + 0.032 * S],
        [-0.095 * S, apronY - 0.24 * S, -L.deskD * 0.5 + 0.028 * S],
        0.007 * S, matIron, { parent: animGroup }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `alch_apron_side_${tag}`,
            makeRoundedBox(0.038 * S, L.apronH, L.deskD - 0.14 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        sideApron.position.set(sgn * L.legInsetX, apronY, 0);
        animGroup.add(sideApron);
    }

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.026 * S, 0.06 * S],
        [0.022 * S, 0.12 * S],
        [0.034 * S, 0.20 * S],
        [0.028 * S, 0.44 * S],
        [0.038 * S, 0.56 * S],
        [0.036 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.025 * S, 0],
        [0.029 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`alch_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`alch_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
            tableBodyNodes.push(leg);
        }
        makeStrutBetween(
            `alch_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            0.018 * S, matIron, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'alch_stretcher_rear',
        [-L.legInsetX, L.stretcherY, -L.legInsetZ],
        [L.legInsetX, L.stretcherY, -L.legInsetZ],
        0.018 * S, matIron, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // ---- 3. Recessed Apothecary Side Cabinet (+X) with Outward-Swinging Hinged Door ----
    const cabBody = markNamedPart(makeMesh(
        'alch_cabinet_body',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.026 * S, L.cabD * 0.80, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(L.cabX, L.cabY, 0);
    animGroup.add(cabBody);
    tableBodyNodes.push(cabBody);

    const cabInnerShelf = makeMesh(
        'alch_cabinet_shelf',
        makeRoundedBox(L.cabW - 0.056 * S, 0.018 * S, L.cabD * 0.72, 0.004 * S, 1, 2.6),
        matWoodDark
    );
    cabInnerShelf.position.set(L.cabX, L.cabY, -0.02 * S);
    animGroup.add(cabInnerShelf);

    const smallVialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.032 * S], [0.024 * S, 0.068 * S],
        [0.011 * S, 0.086 * S], [0.014 * S, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const smallLiqGeo = makeLatheProfile([
        [0, 0.006 * S], [0.021 * S, 0.006 * S], [0.024 * S, 0.032 * S], [0.020 * S, 0.058 * S], [0, 0.058 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const vx = L.cabX + (i === 0 ? -0.065 * S : 0.055 * S);
        const vy = L.cabY + 0.009 * S;
        const vz = -0.03 * S + i * 0.03 * S;
        const vGlass = makeMesh(`alch_cab_vial_${i + 1}`, smallVialGeo, matGlass, false);
        vGlass.position.set(vx, vy, vz);
        const vLiq = makeMesh(`alch_cab_vial_liq_${i + 1}`, smallLiqGeo, i === 0 ? matElixir : matElixirAlt, false);
        vLiq.position.set(vx, vy, vz);
        animGroup.add(vGlass, vLiq);
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [L.cabX + L.cabW * 0.5 - 0.010 * S, L.cabY, L.cabFrontZ + 0.010 * S],
        { role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.45, 0] });
    const doorPanel = markNamedPart(makeMesh(
        'alch_cabinet_door',
        makeRecessedPanel(L.cabW, L.cabH - 0.012 * S, 0.026 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    doorPanel.position.set(-L.cabW * 0.5 + 0.010 * S, 0, 0.008 * S);
    const doorHandle = makeMesh(
        'alch_cabinet_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.075 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    doorHandle.position.set(-L.cabW + 0.058 * S, 0.02 * S, 0.026 * S);
    doorOff.add(doorPanel, doorHandle);
    for (const sy of [-1, 1]) {
        const strap = makeMesh(
            `alch_door_hinge_strap_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(0.095 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matIron
        );
        strap.position.set(-0.042 * S, sy * (L.cabH * 0.32), 0.022 * S);
        doorOff.add(strap);
    }

    // ---- 4. Sliding Recessed Reagent Drawer (-X, prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [L.drawerX, L.drawerY, L.deskD * 0.5 - 0.06 * S],
        { role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'alch_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'alch_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'alch_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.028 * S);

    // Rolled parchment scroll inside the drawer cavity
    const scrollGeo = makeLatheProfile([
        [0, -0.11 * S], [0.020 * S, -0.11 * S], [0.022 * S, 0], [0.020 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);
    const scrollMesh = makeMesh('alch_drawer_scroll', scrollGeo, matParchment);
    scrollMesh.rotation.set(0, 0.12, Math.PI * 0.5);
    scrollMesh.position.set(-0.04 * S, -L.drawerH * 0.18, -L.drawerD * 0.34);
    const scrollBand = makeMesh('alch_drawer_scroll_band', new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.022 * S, 8), matLeather);
    scrollBand.rotation.set(0, 0.12, Math.PI * 0.5);
    scrollBand.position.copy(scrollMesh.position);
    drawerOff.add(drawerBox, drawerFront, drawerPull, scrollMesh, scrollBand);
    scrollGeo.dispose();

    // ---- 5. Tabletop Hero Alchemical Props (Hearth Burner, Boiling Flask, Mortar, Grimoire) ----
    const hearthX = L.deskW * 0.28;
    const hearthZ = 0.04 * S;
    const hearthPad = markNamedPart(makeMesh(
        'alch_hearth_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.016 * S, 0.28 * S, 0.006 * S, 2, 2.5)),
        matStone
    ));
    hearthPad.position.set(hearthX, L.deskH + 0.008 * S, hearthZ);
    animGroup.add(hearthPad);

    const burnerBaseGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.018 * S], [0.040 * S, 0.052 * S],
        [0.018 * S, 0.068 * S], [0.022 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const burnerBase = markNamedPart(makeMesh('alch_spirit_burner', burnerBaseGeo, matBrass));
    burnerBase.position.set(hearthX, L.deskH + 0.014 * S, hearthZ);
    const flameGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.012 * S], [0.016 * S, 0.026 * S], [0.006 * S, 0.048 * S], [0, 0.062 * S]
    ], 10);
    const flameMesh = makeMesh('alch_burner_flame', flameGeo, matElixir, false);
    flameMesh.position.set(hearthX, L.deskH + 0.092 * S, hearthZ);
    animGroup.add(burnerBase, flameMesh);
    burnerBaseGeo.dispose();
    flameGeo.dispose();

    // Iron tripod stand cradling the boiling flask
    const ringY = L.deskH + 0.165 * S;
    const rTripod = 0.072 * S;
    const tripodRing = makeMesh('alch_tripod_ring', new THREE.TorusGeometry(rTripod, 0.008 * S, 8, 16), matIron);
    tripodRing.rotation.x = Math.PI * 0.5;
    tripodRing.position.set(hearthX, ringY, hearthZ);
    animGroup.add(tripodRing);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 0.4;
        makeStrutBetween(
            `alch_tripod_leg_${i + 1}`,
            [hearthX + Math.cos(ang) * (rTripod + 0.018 * S), L.deskH + 0.014 * S, hearthZ + Math.sin(ang) * (rTripod + 0.018 * S)],
            [hearthX + Math.cos(ang) * rTripod, ringY, hearthZ + Math.sin(ang) * rTripod],
            0.007 * S, matIron, { parent: animGroup }
        );
    }

    const boilFlaskGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.010 * S], [0.078 * S, 0.052 * S], [0.080 * S, 0.096 * S],
        [0.056 * S, 0.136 * S], [0.022 * S, 0.162 * S], [0.022 * S, 0.215 * S],
        [0.028 * S, 0.224 * S], [0, 0.224 * S]
    ], 14);
    const boilLiqGeo = makeLatheProfile([
        [0, 0.012 * S], [0.040 * S, 0.016 * S], [0.070 * S, 0.052 * S],
        [0.071 * S, 0.092 * S], [0.062 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const boilFlask = markNamedPart(makeMesh('alch_boiling_flask', boilFlaskGeo, matGlass, false));
    boilFlask.position.set(hearthX, ringY - 0.024 * S, hearthZ);
    const boilLiq = makeMesh('alch_boiling_liquid', boilLiqGeo, matElixir, false);
    boilLiq.position.copy(boilFlask.position);
    const boilCollar = makeMesh('alch_flask_collar', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matBrass);
    boilCollar.rotation.x = Math.PI * 0.5;
    boilCollar.position.set(hearthX, ringY + 0.186 * S, hearthZ);
    animGroup.add(boilFlask, boilLiq, boilCollar);
    boilFlaskGeo.dispose();
    boilLiqGeo.dispose();

    // Stone Mortar & Pestle
    const mortarX = 0.07 * S;
    const mortarZ = 0.21 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.068 * S, 0.036 * S], [0.074 * S, 0.086 * S],
        [0.062 * S, 0.086 * S], [0.050 * S, 0.030 * S], [0, 0.024 * S]
    ], 14);
    const mortarMesh = markNamedPart(makeMesh('alch_mortar', mortarGeo, matStone));
    mortarMesh.position.set(mortarX, L.deskH, mortarZ);
    const pestleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.006 * S], [0.018 * S, 0.032 * S], [0.011 * S, 0.115 * S], [0.014 * S, 0.135 * S], [0, 0.142 * S]
    ], 10);
    const pestleMesh = makeMesh('alch_pestle', pestleGeo, matStone);
    pestleMesh.position.set(mortarX + 0.014 * S, L.deskH + 0.026 * S, mortarZ - 0.008 * S);
    pestleMesh.rotation.set(-0.28, 0.22, -0.42);
    animGroup.add(mortarMesh, pestleMesh);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // Open Alchemical Grimoire on tilted lectern (-X front)
    const bookX = -L.deskW * 0.30;
    const bookZ = 0.07 * S;
    const bookPivot = makeOffsetGroup(animGroup, 'alch_grimoire_group', { rot: [0.22, 0.20, 0], pos: [bookX, L.deskH + 0.042 * S, bookZ] });
    const bookStand = makeMesh('alch_book_stand', makeRoundedBox(0.24 * S, 0.048 * S, 0.18 * S, 0.008 * S, 1, 2.5), matWoodDark);
    bookStand.position.set(0, -0.022 * S, -0.01 * S);
    const bookCover = markNamedPart(makeMesh('alch_grimoire_cover', makeRoundedBox(0.29 * S, 0.018 * S, 0.22 * S, 0.006 * S, 1, 2.5), matLeather));
    bookCover.position.set(0, 0.006 * S, 0);
    const bookPages = makeMesh('alch_grimoire_pages', makeRoundedBox(0.265 * S, 0.024 * S, 0.198 * S, 0.005 * S, 1, 2.5), matParchment);
    bookPages.position.set(0, 0.022 * S, 0);
    bookPivot.add(bookStand, bookCover, bookPages);
    mountSurfaceDecal('alch_grimoire_decal', bookPages, matGrimoireDecal, [0.245 * S, 0.178 * S], {
        face: '+y', surfaceOffset: 0.004, parent: bookPivot
    });

    // Two tabletop reagent potions with corks
    const potionConfigs = [
        { name: 'alch_potion_front_a', x: -0.22 * S, z: -0.14 * S, matL: matElixirAlt, tilt: (rand() - 0.5) * 0.05 },
        { name: 'alch_potion_front_b', x: -0.12 * S, z: -0.18 * S, matL: matElixir, tilt: (rand() - 0.5) * 0.05 }
    ];
    const corkGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 8);
    for (const pc of potionConfigs) {
        const gM = makeMesh(pc.name, smallVialGeo, matGlass, false);
        gM.position.set(pc.x, L.deskH, pc.z);
        gM.rotation.z = pc.tilt;
        const lM = makeMesh(`${pc.name}_liq`, smallLiqGeo, pc.matL, false);
        lM.position.copy(gM.position);
        lM.rotation.copy(gM.rotation);
        const cM = makeMesh(`${pc.name}_cork`, corkGeo, matCork);
        cM.position.set(pc.x, L.deskH + 0.098 * S, pc.z);
        cM.rotation.copy(gM.rotation);
        animGroup.add(gM, lM, cM);
    }

    // ---- 6. Structure Knob: Rear Apothecary Hutch, Reagent Shelf & Alembic Condenser ----
    const rackNodes = [];
    if (hasAlembicRack) {
        const rackW = L.deskW - 0.16 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(
                `alch_rack_post_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rackH + 0.03 * S, 0.15 * S, 0.010 * S, 2, 2.5)),
                matWoodDark
            ));
            post.position.set(sx * (rackW * 0.5 - 0.026 * S), L.deskH + L.rackH * 0.5 - 0.012 * S, L.rackZ);
            animGroup.add(post);
            rackNodes.push(post);
        }

        const backPanel = markNamedPart(makeMesh(
            'alch_rack_backpanel',
            makeRecessedPanel(rackW - 0.06 * S, L.rackH * 0.86, 0.032 * S, 0.026 * S, 0.014 * S, 0.005 * S),
            matWood
        ));
        backPanel.rotation.y = Math.PI;
        backPanel.position.set(0, L.deskH + L.rackH * 0.45, L.rackZ - 0.052 * S);
        animGroup.add(backPanel);
        rackNodes.push(backPanel);

        const upperShelf = markNamedPart(makeMesh(
            'alch_rack_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(rackW + 0.04 * S, 0.034 * S, L.shelfD, 0.009 * S, 2, 2.5)),
            matWood
        ));
        upperShelf.position.set(0, L.shelfY, L.rackZ + 0.01 * S);
        animGroup.add(upperShelf);
        rackNodes.push(upperShelf);

        // Brass retaining rail on front of upper shelf
        makeStrutBetween(
            'alch_shelf_guard_rail',
            [-rackW * 0.47, L.shelfY + 0.048 * S, L.rackZ + L.shelfD * 0.48],
            [rackW * 0.47, L.shelfY + 0.048 * S, L.rackZ + L.shelfD * 0.48],
            0.007 * S, matBrass, { parent: animGroup }
        );
        for (const rx of [-0.45, 0, 0.45]) {
            makeStrutBetween(
                `alch_shelf_guard_pin_${rx === 0 ? 'c' : (rx > 0 ? 'l' : 'r')}`,
                [rackW * rx, L.shelfY + 0.012 * S, L.rackZ + L.shelfD * 0.48],
                [rackW * rx, L.shelfY + 0.050 * S, L.rackZ + L.shelfD * 0.48],
                0.006 * S, matBrass, { parent: animGroup }
            );
        }

        // Row of 4 apothecary jars on the upper shelf
        const jarCount = 4;
        for (let i = 0; i < jarCount; i++) {
            const jx = -rackW * 0.36 + i * (rackW * 0.16);
            const jz = L.rackZ + 0.01 * S + (rand() - 0.5) * 0.018 * S;
            const jY = L.shelfY + 0.016 * S;
            const jGlass = makeMesh(`alch_shelf_vial_${i + 1}`, smallVialGeo, matGlass, false);
            jGlass.position.set(jx, jY, jz);
            jGlass.rotation.y = rand() * Math.PI;
            const jLiq = makeMesh(`alch_shelf_vial_liq_${i + 1}`, smallLiqGeo, i % 2 === 0 ? matElixir : matElixirAlt, false);
            jLiq.position.copy(jGlass.position);
            const jCork = makeMesh(`alch_shelf_vial_cork_${i + 1}`, corkGeo, matCork);
            jCork.position.set(jx, jY + 0.098 * S, jz);
            animGroup.add(jGlass, jLiq, jCork);
        }

        // Brass Alembic Retort Cap + Curved Copper Condenser Tube leading to Catch Flask
        const catchX = hearthX - 0.16 * S;
        const catchZ = L.rackZ + 0.04 * S;
        const tubePts = [
            [hearthX, ringY + 0.195 * S, hearthZ],
            [hearthX, L.shelfY + 0.13 * S, hearthZ - 0.04 * S],
            [hearthX - 0.07 * S, L.shelfY + 0.15 * S, (hearthZ + catchZ) * 0.5],
            [catchX, L.shelfY + 0.12 * S, catchZ],
            [catchX, L.shelfY + 0.08 * S, catchZ]
        ];
        const alembicTube = markNamedPart(makeMesh(
            'alch_alembic_condenser',
            makeTaperedTube(tubePts, [0.014 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 18, 8),
            matBrass
        ));
        animGroup.add(alembicTube);
        rackNodes.push(alembicTube);

        const catchGlass = makeMesh('alch_catch_flask', smallVialGeo, matGlass, false);
        catchGlass.position.set(catchX, L.shelfY + 0.016 * S, catchZ);
        const catchLiq = makeMesh('alch_catch_flask_liq', smallLiqGeo, matElixir, false);
        catchLiq.position.copy(catchGlass.position);
        animGroup.add(catchGlass, catchLiq);
    }

    smallVialGeo.dispose();
    smallLiqGeo.dispose();
    corkGeo.dispose();
    rivetGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [-0.03 * S, L.deskH, 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('slot_1', animGroup, [L.cabX, L.cabY + 0.015 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (hasAlembicRack) {
        addSocket('slot_2', animGroup, [0, L.shelfY + 0.017 * S, L.rackZ + 0.01 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addAutoCollider(tableBodyNodes, { name: 'col_alch_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasAlembicRack && rackNodes.length > 0) {
        addAutoCollider(rackNodes, { name: 'col_alch_table_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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