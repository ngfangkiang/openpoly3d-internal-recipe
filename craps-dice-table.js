// Asset: craps_dice_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide boxman chip bank drawer)
// Features: Stadium-oval mahogany tub, 512px craps felt layout, diamond rubber bumpers, padded leather rail, brass footrail, dice/puck/chips kit

export const meta = {
    id: 'craps_dice_table',
    name: 'Craps Dice Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'surface_placement', 'dice_arena'],
    sceneTags: ['craps', 'casino', 'dice_table', 'furniture', 'interior', 'lounge', 'wood', 'felt', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vegas_emerald', options: ['vegas_emerald', 'monte_carlo_crimson', 'royal_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 2.40, min: 1.90, max: 2.80, step: 0.15 },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vegas Emerald Classic', values: { colorway: 'vegas_emerald', accentColor: '', tableSpan: 2.40, hasTableProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Craps', values: { colorway: 'monte_carlo_crimson', accentColor: '', tableSpan: 1.90, hasTableProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sapphire VIP', values: { colorway: 'royal_sapphire', accentColor: '', tableSpan: 2.80, hasTableProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'High-Roller Night Glow', values: { colorway: 'vegas_emerald', accentColor: '#FF9E2C', tableSpan: 2.55, hasTableProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Casino Bare Table', values: { colorway: 'monte_carlo_crimson', accentColor: '#00E5FF', tableSpan: 2.25, hasTableProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_bar_stool', 'roulette_wheel_table', 'blackjack_card_table', 'velvet_rope_stanchion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vegas_emerald', 'monte_carlo_crimson', 'royal_sapphire'], 'vegas_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 1.90, 2.80, 2.40);
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSpan, hasTableProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vegas_emerald: {
            felt: '#1F6B43', feltLine: '#F5E6C4', feltAccent: '#D9A74A',
            wood: '#6E3B22', woodDark: '#4B2716', leather: '#2A2220',
            brass: '#D8A64A', rubber: '#7B1E24', dice: '#C82333', glow: '#FF9E2C'
        },
        monte_carlo_crimson: {
            felt: '#7E1F2A', feltLine: '#F8ECD4', feltAccent: '#E0B456',
            wood: '#562D1A', woodDark: '#3A1D10', leather: '#241E1E',
            brass: '#E0B354', rubber: '#2B2F36', dice: '#2E8B57', glow: '#FFB84D'
        },
        royal_sapphire: {
            felt: '#1F4478', feltLine: '#EEF4FA', feltAccent: '#D6B05A',
            wood: '#46332B', woodDark: '#2E221D', leather: '#1E242D',
            brass: '#C9D3DC', rubber: '#33243A', dice: '#D93848', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vegas_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableSpan * S,
        tableD: 1.20 * S,
        rCorner: 0.44 * S,
        playY: 0.78 * S,
        subDeckH: 0.095 * S,
        tubWallH: 0.175 * S,
        tubWallT: 0.095 * S,
        railH: 0.052 * S,
        railOverhang: 0.032 * S,
        feltH: 0.014 * S,
        feltW: tableSpan * S - 0.24 * S,
        feltD: 1.20 * S - 0.24 * S,
        apronH: 0.135 * S,
        apronY: 0.78 * S - 0.095 * S - 0.055 * S,
        pedX: tableSpan * S * 0.29,
        pedBaseH: 0.075 * S,
        pedColH: 0.56 * S,
        rPed: 0.13 * S,
        footRailY: 0.155 * S,
        rFootRail: 0.018 * S,
        drawerW: 0.52 * S,
        drawerH: 0.105 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S,
        rPuck: 0.044 * S,
        rChip: 0.022 * S,
        rDice: 0.015 * S
    });

    const matWood = makeMat('mat_craps_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.64, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_craps_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.03
    });
    const matFelt = makeMat('mat_craps_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_craps_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matBrass = makeMat('mat_craps_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_craps_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matDice = makeMat('mat_craps_dice', 'glass_clear', {
        color: pal.dice, roughness: 0.12, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.10
    });
    const matIvory = makeMat('mat_craps_ivory', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.36, metalness: 0.02
    });
    const matObsidian = makeMat('mat_craps_obsidian', 'secondary_trim', {
        color: '#20242A', roughness: 0.34, metalness: 0.06
    });
    const matChipRed = makeMat('mat_chip_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.44, metalness: 0.04 });
    const matChipBlue = makeMat('mat_chip_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.44, metalness: 0.04 });
    const matChipGold = makeMat('mat_chip_gold', 'cloth_accent', { color: '#E0A83E', roughness: 0.40, metalness: 0.12 });
    const matGlow = makeMat('mat_craps_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLayoutDecal = makeCanvasDecal('mat_craps_layout', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const padX = 24, padY = 18;
        const innerW = w - padX * 2, innerH = h - padY * 2;
        ctx.strokeStyle = pal.feltLine;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(padX, padY, innerW, innerH, 42);
        ctx.stroke();

        ctx.strokeStyle = pal.feltAccent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(padX + 18, padY + 18, innerW - 36, innerH - 36, 30);
        ctx.stroke();

        const drawWing = (xStart, dir) => {
            const boxW = 24, boxH = 44;
            const labels = ['4', '5', 'SIX', '8', '9', '10'];
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < 6; i++) {
                const bx = dir > 0 ? xStart + i * boxW : xStart - (i + 1) * boxW;
                const by = padY + 28;
                ctx.strokeStyle = pal.feltLine;
                ctx.lineWidth = 1.8;
                ctx.strokeRect(bx, by, boxW, boxH);
                ctx.fillStyle = pal.feltAccent;
                ctx.fillText(labels[i], bx + boxW * 0.5, by + boxH * 0.5, boxW - 4);
            }
            const comeX = dir > 0 ? xStart : xStart - boxW * 6;
            ctx.strokeStyle = pal.feltLine;
            ctx.strokeRect(comeX, padY + 76, boxW * 6, 40);
            ctx.fillStyle = pal.feltLine;
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('COME', comeX + boxW * 3, padY + 96, boxW * 5.4);

            ctx.strokeStyle = pal.feltAccent;
            ctx.strokeRect(comeX, padY + 120, boxW * 6, 32);
            ctx.fillStyle = pal.feltAccent;
            ctx.font = 'bold 11px sans-serif';
            ctx.fillText('2 • 3 • 4 • FIELD • 9 • 10 • 12', comeX + boxW * 3, padY + 136, boxW * 5.6);

            ctx.fillStyle = pal.feltLine;
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText('PASS LINE', comeX + boxW * 3, padY + innerH - 12, boxW * 5.4);
        };
        drawWing(padX + 26, 1);
        drawWing(w - padX - 26, -1);

        const cx = w * 0.5, propW = 104, propH = 128;
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(cx - propW * 0.5, padY + 26, propW, propH);
        ctx.strokeStyle = pal.feltAccent;
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - propW * 0.5, padY + 26, propW, propH);
        ctx.fillStyle = pal.feltLine;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ANY SEVEN  4-1', cx, padY + 42, propW - 10);
        ctx.beginPath();
        ctx.moveTo(cx - propW * 0.5, padY + 54);
        ctx.lineTo(cx + propW * 0.5, padY + 54);
        ctx.moveTo(cx - propW * 0.5, padY + 114);
        ctx.lineTo(cx + propW * 0.5, padY + 114);
        ctx.moveTo(cx, padY + 54);
        ctx.lineTo(cx, padY + 114);
        ctx.stroke();
        ctx.fillStyle = pal.feltAccent;
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('HARD 6', cx - 25, padY + 72, 44);
        ctx.fillText('HARD 8', cx + 25, padY + 72, 44);
        ctx.fillText('HARD 4', cx - 25, padY + 98, 44);
        ctx.fillText('HARD 10', cx + 25, padY + 98, 44);
        ctx.fillStyle = pal.feltLine;
        ctx.fillText('ANY CRAPS  7-1', cx, padY + 134, propW - 10);
    }, { width: 512, height: 256, transparent: true, roughness: 0.88, metalness: 0.0 });

    const matPlaqueDecal = makeCanvasDecal('mat_craps_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2016';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND CRAPS', w * 0.5, h * 0.38, w - 34);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillStyle = '#F5E6C4';
        ctx.fillText('TABLE 07 • HIGH LIMIT', w * 0.5, h * 0.70, w - 34);
    }, { width: 256, height: 96, transparent: false, roughness: 0.32, metalness: 0.40 });

    const matPuckDecal = makeCanvasDecal('mat_puck_on', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3EA';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 128, height: 128, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vegas_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_craps_felt) matByName.mat_craps_felt.color.set(p.felt);
        if (matByName.mat_craps_wood) matByName.mat_craps_wood.color.set(p.wood);
        if (matByName.mat_craps_wood_dark) matByName.mat_craps_wood_dark.color.set(p.woodDark);
        if (matByName.mat_craps_leather) matByName.mat_craps_leather.color.set(p.leather);
        if (matByName.mat_craps_brass) matByName.mat_craps_brass.color.set(p.brass);
        if (matByName.mat_craps_rubber) matByName.mat_craps_rubber.color.set(p.rubber);
        if (matByName.mat_craps_dice) matByName.mat_craps_dice.color.set(p.dice);
        if (matByName.mat_craps_glow) {
            matByName.mat_craps_glow.color.set(g);
            setDayEmissive(matByName.mat_craps_glow, g, 0.18);
            setNightEmissive(matByName.mat_craps_glow, g, 1.45);
        }
    });

    function makeStadiumPts(w, d, rC, cornerSegs = 6) {
        const r = Math.min(rC, w * 0.46, d * 0.46);
        const hx = w * 0.5 - r, hz = d * 0.5 - r;
        const pts = [];
        const corners = [
            [hx, hz, 0, Math.PI * 0.5],
            [-hx, hz, Math.PI * 0.5, Math.PI],
            [-hx, -hz, Math.PI, Math.PI * 1.5],
            [hx, -hz, Math.PI * 1.5, Math.PI * 2]
        ];
        for (const [cx, cz, a0, a1] of corners) {
            for (let i = 0; i <= cornerSegs; i++) {
                const a = a0 + (a1 - a0) * (i / cornerSegs);
                pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
            }
        }
        return pts;
    }

    const outerPts = makeStadiumPts(L.tableW, L.tableD, L.rCorner, 6);
    const innerPts = makeStadiumPts(L.tableW - L.tubWallT * 2, L.tableD - L.tubWallT * 2, Math.max(0.16 * S, L.rCorner - L.tubWallT), 6).reverse();
    const feltPts = makeStadiumPts(L.tableW - L.tubWallT * 1.85, L.tableD - L.tubWallT * 1.85, Math.max(0.16 * S, L.rCorner - L.tubWallT * 0.92), 6);
    const subDeckPts = makeStadiumPts(L.tableW - 0.03 * S, L.tableD - 0.03 * S, L.rCorner - 0.015 * S, 6);

    const subDeckGeo = makeBeveledExtrude(subDeckPts, L.subDeckH, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const subDeckMesh = markNamedPart(makeMesh('craps_sub_deck', subDeckGeo, matWoodDark));
    subDeckMesh.position.set(0, L.playY - L.subDeckH * 0.5, 0);
    animGroup.add(subDeckMesh);

    const feltGeo = makeBeveledExtrude(feltPts, L.feltH, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    const feltMesh = markNamedPart(makeMesh('craps_felt_arena', feltGeo, matFelt));
    feltMesh.position.set(0, L.playY + L.feltH * 0.5 - 0.004 * S, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal('craps_felt_layout_decal', feltMesh, matLayoutDecal, [L.feltW * 0.94, L.feltD * 0.90], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tubWallGeo = makeBeveledExtrude(outerPts, L.tubWallH, 0.014 * S, { axis: 'y', bevelSegments: 2, holes: [innerPts] });
    const tubWallMesh = markNamedPart(makeMesh('craps_tub_wall', bakeConvexEdgeHighlight(tubWallGeo), matWood));
    tubWallMesh.position.set(0, L.playY + L.tubWallH * 0.5 - 0.012 * S, 0);
    animGroup.add(tubWallMesh);

    const railOuterPts = makeStadiumPts(L.tableW + L.railOverhang * 2, L.tableD + L.railOverhang * 2, L.rCorner + L.railOverhang, 6);
    const railInnerPts = makeStadiumPts(L.tableW - L.tubWallT * 1.45, L.tableD - L.tubWallT * 1.45, Math.max(0.18 * S, L.rCorner - L.tubWallT * 0.72), 6).reverse();
    const railGeo = makeBeveledExtrude(railOuterPts, L.railH, 0.018 * S, { axis: 'y', bevelSegments: 3, holes: [railInnerPts] });
    const railMesh = markNamedPart(makeMesh('craps_padded_armrest', railGeo, matLeather));
    railMesh.position.set(0, L.playY + L.tubWallH + L.railH * 0.5 - 0.018 * S, 0);
    animGroup.add(railMesh);

    const chipRailStripW = L.tableW - L.rCorner * 2.1;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const groove = makeMesh(`craps_chip_rail_${tag}`, makeRecessedPanel(chipRailStripW, 0.026 * S, 0.056 * S, 0.010 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matWoodDark);
        groove.position.set(0, L.playY + L.tubWallH - 0.016 * S, sz * (L.tableD * 0.5 - L.tubWallT * 0.52));
        animGroup.add(groove);
        const ledStrip = makeMesh(`craps_under_glow_${tag}`, makeRoundedBox(chipRailStripW * 0.92, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(0, L.playY - L.subDeckH + 0.004 * S, sz * (L.tableD * 0.5 - 0.025 * S));
        animGroup.add(ledStrip);
    }

    const pyramidGeo = makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.024 * S, 4));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.tableW * 0.5 - L.tubWallT - 0.012 * S);
        const bumperBacking = markNamedPart(makeMesh(`craps_bumper_wall_${tag}`, makeRoundedBox(0.020 * S, L.tubWallH * 0.78, L.tableD - L.rCorner * 1.45, 0.005 * S, 1, 2.5), matRubber));
        bumperBacking.position.set(bx, L.playY + L.tubWallH * 0.44, 0);
        animGroup.add(bumperBacking);
        for (let row = 0; row < 2; row++) {
            for (let col = -3; col <= 3; col++) {
                const py = makeMesh(`craps_diamond_${tag}_${row}_${col + 3}`, pyramidGeo, matRubber, false);
                py.position.set(bx - sx * 0.014 * S, L.playY + 0.048 * S + row * 0.052 * S, col * 0.068 * S);
                py.rotation.z = sx * Math.PI * 0.5;
                py.rotation.x = Math.PI * 0.25;
                animGroup.add(py);
            }
        }
    }
    pyramidGeo.dispose();

    const apronW = L.tableW - L.rCorner * 1.75;
    const apronFront = markNamedPart(makeMesh('craps_apron_front', makeRoundedBox(apronW, L.apronH, 0.042 * S, 0.010 * S, 2, 2.5), matWood));
    apronFront.position.set(0, L.apronY, L.tableD * 0.5 - 0.14 * S);
    const apronBack = markNamedPart(makeMesh('craps_apron_back', makeRecessedPanel(apronW, L.apronH, 0.045 * S, 0.024 * S, 0.018 * S, 0.006 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -(L.tableD * 0.5 - 0.14 * S));
    animGroup.add(apronFront, apronBack);

    const plaqueFrame = makeMesh('craps_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.115 * S, 0.016 * S, 0.005 * S, 2, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('craps_plaque_decal', plaqueFrame, matPlaqueDecal, [0.33 * S, 0.095 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const boxmanTray = markNamedPart(makeMesh('craps_boxman_chip_bank', makeRecessedPanel(0.58 * S, 0.052 * S, 0.14 * S, 0.016 * S, 0.036 * S, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    boxmanTray.position.set(0, L.playY + L.tubWallH - 0.022 * S, L.tableD * 0.5 - L.tubWallT * 0.60);
    animGroup.add(boxmanTray);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bank_pivot', animGroup, [0, L.apronY - 0.006 * S, L.tableD * 0.5 - 0.115 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bank_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('craps_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('craps_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('craps_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.028 * S);
    const drawerLock = makeMesh('craps_drawer_lock', makeRoundedBox(0.030 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.4), matBrass);
    drawerLock.position.set(L.drawerW * 0.36, 0.018 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLock);

    const pedColGeo = makeLatheProfile([
        [0, 0], [L.rPed * 1.55, 0], [L.rPed * 1.48, 0.05 * S], [L.rPed * 1.15, 0.11 * S],
        [L.rPed * 0.92, 0.19 * S], [L.rPed * 1.06, 0.34 * S], [L.rPed * 0.95, 0.48 * S],
        [L.rPed * 1.32, L.pedColH], [0, L.pedColH]
    ], 14);
    const pedRingGeo = makeLatheProfile([
        [0, 0], [L.rPed * 1.24, 0], [L.rPed * 1.28, 0.028 * S], [L.rPed * 1.22, 0.044 * S], [0, 0.044 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedX;
        const plinth = markNamedPart(makeMesh(`craps_pedestal_plinth_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.pedBaseH, 0.72 * S, 0.020 * S, 2, 2.4)), matWoodDark));
        plinth.position.set(px, L.pedBaseH * 0.5, 0);
        const col = markNamedPart(makeMesh(`craps_pedestal_col_${tag}`, pedColGeo, matWood));
        col.position.set(px, L.pedBaseH - 0.01 * S, 0);
        const ringBot = makeMesh(`craps_pedestal_ring_bot_${tag}`, pedRingGeo, matBrass);
        ringBot.position.set(px, L.pedBaseH + 0.08 * S, 0);
        const ringTop = makeMesh(`craps_pedestal_ring_top_${tag}`, pedRingGeo, matBrass);
        ringTop.position.set(px, L.pedBaseH + L.pedColH - 0.06 * S, 0);
        const capPlate = makeMesh(`craps_pedestal_cap_${tag}`, makeRoundedBox(0.42 * S, 0.065 * S, 0.64 * S, 0.012 * S, 2, 2.5), matWoodDark);
        capPlate.position.set(px, L.playY - L.subDeckH - 0.022 * S, 0);
        animGroup.add(plinth, col, ringBot, ringTop, capPlate);
    }
    pedColGeo.dispose();
    pedRingGeo.dispose();

    const stretcher = markNamedPart(makeMesh('craps_base_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(L.pedX * 2.0, 0.075 * S, 0.14 * S, 0.014 * S, 2, 2.5)), matWoodDark));
    stretcher.position.set(0, L.footRailY + 0.02 * S, 0);
    animGroup.add(stretcher);

    const railLoopPts = makeStadiumPts(L.tableW - 0.18 * S, L.tableD - 0.14 * S, L.rCorner - 0.08 * S, 5).map(([u, v]) => [u, L.footRailY, v]);
    const footRailGeo = makeTaperedTube(railLoopPts, L.rFootRail, 48, 8, { closed: true });
    const footRailMesh = markNamedPart(makeMesh('craps_brass_footrail', footRailGeo, matBrass));
    animGroup.add(footRailMesh);

    const stanchionAnchors = [
        [-L.pedX, L.tableD * 0.5 - 0.07 * S, -L.pedX, 0.28 * S],
        [L.pedX, L.tableD * 0.5 - 0.07 * S, L.pedX, 0.28 * S],
        [-L.pedX, -(L.tableD * 0.5 - 0.07 * S), -L.pedX, -0.28 * S],
        [L.pedX, -(L.tableD * 0.5 - 0.07 * S), L.pedX, -0.28 * S],
        [-(L.tableW * 0.5 - 0.09 * S), 0, -L.pedX - 0.14 * S, 0],
        [L.tableW * 0.5 - 0.09 * S, 0, L.pedX + 0.14 * S, 0]
    ];
    for (let i = 0; i < stanchionAnchors.length; i++) {
        const [rx, rz, px, pz] = stanchionAnchors[i];
        makeStrutBetween(`craps_footrail_bracket_${i}`, [px, L.footRailY, pz], [rx, L.footRailY, rz], 0.013 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`craps_footrail_post_${i}`, [rx, 0.01 * S, rz], [rx, L.footRailY, rz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const cupGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.056 * S], [0.054 * S, 0.062 * S],
        [0.054 * S, 0.068 * S], [0.040 * S, 0.068 * S], [0.038 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cup = makeMesh(`craps_cup_holder_${tag}`, cupGeo, matBrass);
        cup.position.set(sx * (L.tableW * 0.5 - 0.16 * S), L.playY + L.tubWallH - 0.058 * S, -(L.tableD * 0.5 - 0.14 * S));
        animGroup.add(cup);
    }
    cupGeo.dispose();

    if (hasTableProps) {
        const puckGeo = makeLatheProfile([[0, 0], [L.rPuck, 0], [L.rPuck, 0.022 * S], [L.rPuck * 0.94, 0.026 * S], [0, 0.026 * S]], 16);
        const puckMesh = markNamedPart(makeMesh('craps_on_puck', puckGeo, matObsidian));
        puckMesh.position.set(-L.feltW * 0.24, L.playY + L.feltH - 0.002 * S, -L.feltD * 0.26);
        animGroup.add(puckMesh);
        mountSurfaceDecal('craps_puck_decal', puckMesh, matPuckDecal, [L.rPuck * 1.72, L.rPuck * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        puckGeo.dispose();

        const dieGeo = makeRoundedBox(L.rDice * 2, L.rDice * 2, L.rDice * 2, 0.004 * S, 2, 2.5);
        const pipGeo = new THREE.SphereGeometry(0.0028 * S, 6, 4);
        const diceCoords = [
            [-0.18 * S, 0.06 * S, 0.42],
            [-0.10 * S, 0.11 * S, -0.68]
        ];
        for (let i = 0; i < diceCoords.length; i++) {
            const [dx, dz, yaw] = diceCoords[i];
            const die = markNamedPart(makeMesh(`craps_die_${i + 1}`, dieGeo, matDice));
            die.position.set(dx, L.playY + L.feltH + L.rDice - 0.003 * S, dz);
            die.rotation.y = yaw;
            animGroup.add(die);
            const pipOffsets = i === 0
                ? [[-0.007 * S, 0.007 * S], [0.007 * S, -0.007 * S], [0, 0]]
                : [[-0.007 * S, -0.007 * S], [0.007 * S, -0.007 * S], [-0.007 * S, 0.007 * S], [0.007 * S, 0.007 * S]];
            for (let p = 0; p < pipOffsets.length; p++) {
                const pip = makeMesh(`craps_die_${i + 1}_pip_${p}`, pipGeo, matIvory, false);
                pip.position.set(pipOffsets[p][0], L.rDice + 0.001 * S, pipOffsets[p][1]);
                die.add(pip);
            }
        }
        dieGeo.dispose();
        pipGeo.dispose();

        const boatGeo = makeRecessedPanel(0.18 * S, 0.036 * S, 0.095 * S, 0.014 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
        const diceBoat = markNamedPart(makeMesh('craps_dice_boat', boatGeo, matWood));
        diceBoat.position.set(0.04 * S, L.playY + L.feltH + 0.016 * S, -L.feltD * 0.36);
        diceBoat.rotation.y = 0.06;
        animGroup.add(diceBoat);

        const stickPts = [
            [-0.42 * S, L.playY + L.feltH + 0.012 * S, -L.feltD * 0.30],
            [-0.08 * S, L.playY + L.feltH + 0.014 * S, -L.feltD * 0.25],
            [0.24 * S, L.playY + L.feltH + 0.014 * S, -L.feltD * 0.21],
            [0.34 * S, L.playY + L.feltH + 0.012 * S, -L.feltD * 0.14],
            [0.36 * S, L.playY + L.feltH + 0.012 * S, -L.feltD * 0.06]
        ];
        const stickMesh = markNamedPart(makeMesh('craps_croupier_stick', makeTaperedTube(stickPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.006 * S, 0.005 * S], 18, 6), matBrass));
        animGroup.add(stickMesh);

        const chipMats = [matChipRed, matChipBlue, matChipGold, matObsidian];
        const bankStacks = [
            [-0.20 * S, 0, 5], [-0.12 * S, 1, 6], [-0.04 * S, 2, 4],
            [0.04 * S, 3, 5], [0.12 * S, 0, 6], [0.20 * S, 1, 4]
        ];
        for (let i = 0; i < bankStacks.length; i++) {
            const [cx, mIdx, count] = bankStacks[i];
            const hStack = count * 0.007 * S;
            const stackGeo = makeLatheProfile([[0, 0], [L.rChip, 0], [L.rChip, hStack], [0, hStack]], 10);
            const stack = makeMesh(`craps_bank_chips_${i}`, stackGeo, chipMats[mIdx]);
            stack.position.set(cx, L.playY + L.tubWallH - 0.030 * S, L.tableD * 0.5 - L.tubWallT * 0.60);
            animGroup.add(stack);
            stackGeo.dispose();
        }

        const feltStacks = [
            [-L.feltW * 0.30, L.feltD * 0.24, 0, 4],
            [-L.feltW * 0.26, L.feltD * 0.26, 2, 2],
            [L.feltW * 0.28, L.feltD * 0.22, 1, 5],
            [L.feltW * 0.23, -L.feltD * 0.16, 3, 3]
        ];
        for (let i = 0; i < feltStacks.length; i++) {
            const [fx, fz, mIdx, count] = feltStacks[i];
            const hStack = count * 0.007 * S;
            const stackGeo = makeLatheProfile([[0, 0], [L.rChip, 0], [L.rChip, hStack], [0, hStack]], 10);
            const stack = makeMesh(`craps_bet_chips_${i}`, stackGeo, chipMats[mIdx]);
            stack.position.set(fx + (rand() - 0.5) * 0.01 * S, L.playY + L.feltH - 0.002 * S, fz);
            animGroup.add(stack);
            stackGeo.dispose();
        }
    }

    addSocket('tabletop_center', animGroup, [0, L.playY + L.feltH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot_1', animGroup, [-(L.tableW * 0.5 - 0.16 * S), L.playY + L.tubWallH, -(L.tableD * 0.5 - 0.14 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [L.tableW * 0.5 - 0.16 * S, L.playY + L.tubWallH, -(L.tableD * 0.5 - 0.14 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subDeckMesh, tubWallMesh, railMesh], { name: 'col_craps_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([stretcher, footRailMesh], { name: 'col_craps_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}