// Asset: alchemy_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Role: Arcane alchemist workbench with sliding reagent drawer, transmutation mat & optional alembic hutch
// Rig: hinge_mechanism (prismatic_slide drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'alchemy_table',
    name: 'Alchemist Workbench Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'crafting_station', 'surface_placement'],
    sceneTags: ['alchemy', 'table', 'desk', 'furniture', 'fantasy', 'arcane', 'crafting', 'potion', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_oak', options: ['arcane_oak', 'emerald_apothecary', 'crimson_scholar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasAlembicRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Oak Workbench', values: { colorway: 'arcane_oak', accentColor: '', widthSpan: 1.45, hasAlembicRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Apothecary Desk', values: { colorway: 'emerald_apothecary', accentColor: '', widthSpan: 1.20, hasAlembicRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Scholar Lab', values: { colorway: 'crimson_scholar', accentColor: '', widthSpan: 1.70, hasAlembicRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Transmutation', values: { colorway: 'arcane_oak', accentColor: '#00E5FF', widthSpan: 1.45, hasAlembicRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Prep Table', values: { colorway: 'emerald_apothecary', accentColor: '#FF9E2C', widthSpan: 1.55, hasAlembicRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alchemist_potion_rack', 'arcane_spellbook_stand', 'medieval_cauldron_hearth', 'wizard_study_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, inferSpatialPropRoleProfile, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_oak', 'emerald_apothecary', 'crimson_scholar'], 'arcane_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasAlembicRack = options.hasAlembicRack !== undefined ? Boolean(options.hasAlembicRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAlembicRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcane_oak: { wood: '#7E5330', woodDark: '#56361D', iron: '#383F48', brass: '#D4A24C', leather: '#4C2E3E', stone: '#78808C', glow: '#00E5FF', glowAlt: '#FF9E2C' },
        emerald_apothecary: { wood: '#8B623B', woodDark: '#5E3E22', iron: '#343D3B', brass: '#CFA049', leather: '#2E5A46', stone: '#7A837E', glow: '#3CF08A', glowAlt: '#FF9E2C' },
        crimson_scholar: { wood: '#6B4229', woodDark: '#472918', iron: '#2F333B', brass: '#DFAA4E', leather: '#7E2A35', stone: '#767982', glow: '#FF3B6B', glowAlt: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const glowAltHex = pal.glowAlt;

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.78 * S,
        deskD: 0.76 * S,
        topThick: 0.060 * S,
        apronH: 0.145 * S,
        legH: 0.735 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        drawerW: 0.46 * S,
        drawerH: 0.112 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.34 * S,
        shelfH: 0.34 * S,
        shelfD: 0.20 * S,
        shelfThick: 0.030 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_alchemy_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_alchemy_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03 });
    const matIron = makeMat('mat_alchemy_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_alchemy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_alchemy_leather', 'cloth_accent', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matStone = makeMat('mat_alchemy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matParchment = makeMat('mat_alchemy_parchment', 'primary_surface', { color: '#F2E5C8', roughness: 0.86, metalness: 0.0 });
    const matCork = makeMat('mat_alchemy_cork', 'wood_natural', { color: '#B5895A', roughness: 0.86, metalness: 0.0, microKind: 'cork' });
    const matGlass = makeMat('mat_alchemy_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_alchemy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowAlt = makeMat('mat_alchemy_glow_alt', 'emissive_core', {
        color: glowAltHex, roughness: 0.14, metalness: 0.06,
        emissive: glowAltHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowAltHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowAltHex, nightEmissiveIntensity: 1.25
    });

    const matDecalRune = makeCanvasDecal('mat_decal_rune', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C478';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(cx, cy, rOut, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, rOut * 0.82, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rOut * 0.42, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                const a = -Math.PI * 0.5 + k * Math.PI + (i * Math.PI * 2) / 3;
                const px = cx + Math.cos(a) * rOut * 0.82;
                const py = cy + Math.sin(a) * rOut * 0.82;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
        ctx.fillStyle = '#E8C478';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rOut * 0.91, cy + Math.sin(a) * rOut * 0.91, 8, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.45, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matDecalGrimoire = makeCanvasDecal('mat_decal_grimoire', (ctx, w, h) => {
        ctx.fillStyle = '#F2E5C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3C24';
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath(); ctx.moveTo(w * 0.5, 22); ctx.lineTo(w * 0.5, h - 22); ctx.stroke();
        ctx.fillStyle = '#4B2E1E';
        ctx.font = 'bold 28px serif';
        ctx.fillText('ELIXIR IV', 42, 74, w * 0.38);
        ctx.strokeStyle = '#8C3B3B';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(w * 0.25, h * 0.52, 64, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w * 0.25, h * 0.52 - 54); ctx.lineTo(w * 0.25 + 48, h * 0.52 + 36); ctx.lineTo(w * 0.25 - 48, h * 0.52 + 36); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = '#523828';
        for (let row = 0; row < 7; row++) {
            ctx.fillRect(w * 0.56, 68 + row * 48, w * 0.34, 10);
            ctx.fillRect(w * 0.56, 86 + row * 48, w * 0.26, 7);
        }
    }, { size: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alchemy_wood) matByName.mat_alchemy_wood.color.set(p.wood);
        if (matByName.mat_alchemy_wood_dark) matByName.mat_alchemy_wood_dark.color.set(p.woodDark);
        if (matByName.mat_alchemy_iron) matByName.mat_alchemy_iron.color.set(p.iron);
        if (matByName.mat_alchemy_brass) matByName.mat_alchemy_brass.color.set(p.brass);
        if (matByName.mat_alchemy_leather) matByName.mat_alchemy_leather.color.set(p.leather);
        if (matByName.mat_alchemy_stone) matByName.mat_alchemy_stone.color.set(p.stone);
        if (matByName.mat_alchemy_glow) {
            matByName.mat_alchemy_glow.color.set(g);
            setDayEmissive(matByName.mat_alchemy_glow, g, 0.30);
            setNightEmissive(matByName.mat_alchemy_glow, g, 1.55);
        }
        if (matByName.mat_alchemy_glow_alt) {
            matByName.mat_alchemy_glow_alt.color.set(p.glowAlt);
            setDayEmissive(matByName.mat_alchemy_glow_alt, p.glowAlt, 0.22);
            setNightEmissive(matByName.mat_alchemy_glow_alt, p.glowAlt, 1.25);
        }
        if (matByName.mat_decal_rune) {
            setDayEmissive(matByName.mat_decal_rune, g, 0.12);
            setNightEmissive(matByName.mat_decal_rune, g, 1.15);
        }
    });

    const bodyGroup = makeGroup('table_body_group');
    animGroup.add(bodyGroup);

    // 1. Primary Tabletop & Forged Corner Brackets
    const topMesh = markNamedPart(makeMesh('alchemy_tabletop', makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.020 * S, 2, L.smoothness), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    bodyGroup.add(topMesh);

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`table_corner_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.014 * S, 0.088 * S, 0.012 * S, 2, 2.5)), matIron);
            brk.position.set(sx * (L.deskW * 0.5 - 0.036 * S), L.deskH - L.topThick * 0.5, sz * (L.deskD * 0.5 - 0.036 * S));
            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.deskW * 0.5 - 0.044 * S), L.deskH + 0.008 * S, sz * (L.deskD * 0.5 - 0.044 * S));
            bodyGroup.add(brk, riv);
        }
    }

    // 2. Aprons, Back Wainscoting Panel & Turned Baluster Legs
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh('alchemy_apron_back', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.040 * S, 0.024 * S, 0.018 * S, 0.006 * S), matWoodDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.deskD * 0.5 + 0.070 * S);
    bodyGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`alchemy_apron_side_${tag}`, makeRoundedBox(0.038 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5), matWoodDark);
        sideApron.position.set(sgn * (L.deskW * 0.5 - 0.085 * S), apronY, 0);
        bodyGroup.add(sideApron);
    }

    const drawerX = L.deskW * 0.5 - L.drawerW * 0.5 - 0.11 * S;
    const frontLeftW = Math.max(0.18 * S, (drawerX - L.drawerW * 0.5) - (-L.deskW * 0.5 + 0.085 * S));
    const frontApronL = makeMesh('alchemy_apron_front_l', makeRoundedBox(frontLeftW, L.apronH * 0.72, 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark);
    frontApronL.position.set(-L.deskW * 0.5 + 0.085 * S + frontLeftW * 0.5, apronY + L.apronH * 0.14, L.deskD * 0.5 - 0.085 * S);
    bodyGroup.add(frontApronL);

    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.055 * S], [0.024 * S, 0.12 * S],
        [0.038 * S, 0.24 * S], [0.030 * S, 0.44 * S], [0.044 * S, 0.62 * S],
        [0.042 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.034 * S, 0.062 * S], [0.026 * S, 0.068 * S], [0, 0.068 * S]], 12);

    const legXAbs = L.deskW * 0.5 - L.legInsetX;
    const legZAbs = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`alchemy_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legXAbs, 0, sz * legZAbs);
            const fer = makeMesh(`alchemy_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legXAbs, 0, sz * legZAbs);
            bodyGroup.add(leg, fer);
        }
        makeStrutBetween(`alchemy_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legXAbs, 0.17 * S, -legZAbs], [sx * legXAbs, 0.17 * S, legZAbs], 0.018 * S, matWoodDark, { parent: bodyGroup, embed: 0.018 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Rear lower stretcher + iron X-braces (staggered in Z to prevent coplanar Z-fighting)
    makeStrutBetween('alchemy_stretcher_rear', [-legXAbs, 0.17 * S, -legZAbs], [legXAbs, 0.17 * S, -legZAbs], 0.020 * S, matWoodDark, { parent: bodyGroup, embed: 0.018 * S });
    makeStrutBetween('alchemy_rear_brace_a', [-legXAbs + 0.02 * S, 0.19 * S, -legZAbs + 0.008 * S], [legXAbs - 0.02 * S, apronY - 0.04 * S, -legZAbs + 0.008 * S], 0.010 * S, matIron, { parent: bodyGroup, embed: 0.014 * S });
    makeStrutBetween('alchemy_rear_brace_b', [legXAbs - 0.02 * S, 0.19 * S, -legZAbs - 0.008 * S], [-legXAbs + 0.02 * S, apronY - 0.04 * S, -legZAbs - 0.008 * S], 0.010 * S, matIron, { parent: bodyGroup, embed: 0.014 * S });

    // Lower rear reagent shelf plank + stoneware jug
    const lowShelfD = 0.24 * S;
    const lowShelfZ = -legZAbs + lowShelfD * 0.5 - 0.01 * S;
    const lowShelf = makeMesh('alchemy_lower_shelf', makeRoundedBox(L.deskW - 0.22 * S, 0.026 * S, lowShelfD, 0.008 * S, 1, 2.5), matWood);
    lowShelf.position.set(0, 0.182 * S, lowShelfZ);
    bodyGroup.add(lowShelf);

    const jugGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.072 * S, 0.08 * S], [0.068 * S, 0.16 * S],
        [0.032 * S, 0.21 * S], [0.038 * S, 0.24 * S], [0.026 * S, 0.24 * S], [0, 0.22 * S]
    ], 12);
    const jugMesh = makeMesh('alchemy_lower_jug', jugGeo, matStone);
    jugMesh.position.set(-L.deskW * 0.24, 0.190 * S, lowShelfZ);
    const jugCork = makeMesh('alchemy_lower_jug_cork', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.025 * S, 0.032 * S], [0, 0.032 * S]], 8), matCork);
    jugCork.position.set(-L.deskW * 0.24, 0.415 * S, lowShelfZ);
    bodyGroup.add(jugMesh, jugCork);
    jugGeo.dispose();

    // 3. Articulated Prismatic Sliding Drawer + Interior Loot
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, apronY, L.deskD * 0.5 - 0.065 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('alchemy_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('alchemy_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerEscutcheon = makeMesh('alchemy_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.5)), matIron);
    drawerEscutcheon.position.set(0, 0, 0.022 * S);
    const drawerPull = makeMesh('alchemy_drawer_pull', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matBrass);
    drawerPull.position.set(0, -0.006 * S, 0.032 * S);
    drawerPull.rotation.x = 0.25;
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull);

    // Interior scroll & spare vial inside drawer cavity
    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const drawerScroll = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
    drawerScroll.rotation.z = Math.PI * 0.5;
    drawerScroll.rotation.y = 0.12;
    drawerScroll.position.set(0.10 * S, -L.drawerH * 0.22, -L.drawerD * 0.34);
    const drawerVial = makeMesh('drawer_spare_vial', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.08 * S], [0.012 * S, 0.11 * S], [0, 0.11 * S]], 10), matGlowAlt);
    drawerVial.rotation.z = Math.PI * 0.5;
    drawerVial.position.set(-0.08 * S, -L.drawerH * 0.20, -L.drawerD * 0.22);
    drawerOff.add(drawerScroll, drawerVial);
    scrollGeo.dispose();

    // 4. Hero Tabletop Storytelling (Work Mat + Transmutation Circle, Grimoire, Mortar & Pestle, Potion Flasks, Candle)
    const matPad = markNamedPart(makeMesh('alchemy_work_mat', makeRoundedBox(L.deskW * 0.44, 0.010 * S, L.deskD * 0.54, 0.005 * S, 1, 2.6), matLeather));
    matPad.position.set(-L.deskW * 0.04, L.deskH + 0.003 * S, 0.08 * S);
    bodyGroup.add(matPad);
    const rRuneDia = Math.min(L.deskW * 0.44, L.deskD * 0.54) * 0.84;
    mountSurfaceDecal('alchemy_rune_circle_decal', matPad, matDecalRune, [rRuneDia, rRuneDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Open Grimoire on left-front
    const bookGroup = makeGroup('alchemy_grimoire_group');
    bookGroup.position.set(-L.deskW * 0.34, L.deskH, 0.14 * S);
    bookGroup.rotation.y = 0.22 + (rand() - 0.5) * 0.08;
    const bookCover = makeMesh('grimoire_cover', makeRoundedBox(0.24 * S, 0.014 * S, 0.18 * S, 0.005 * S, 1, 2.5), matLeather);
    bookCover.position.set(0, 0.006 * S, 0);
    const bookPages = markNamedPart(makeMesh('grimoire_pages', makeRoundedBox(0.224 * S, 0.022 * S, 0.166 * S, 0.005 * S, 1, 2.5), matParchment));
    bookPages.position.set(0, 0.018 * S, 0);
    bookGroup.add(bookCover, bookPages);
    bodyGroup.add(bookGroup);
    mountSurfaceDecal('grimoire_page_decal', bookPages, matDecalGrimoire, [0.21 * S, 0.152 * S], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Granite Mortar & Pestle on right-front
    const mx = L.deskW * 0.34, mz = 0.16 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.064 * S, 0.048 * S], [0.068 * S, 0.086 * S],
        [0.056 * S, 0.088 * S], [0.044 * S, 0.036 * S], [0, 0.030 * S]
    ], 14);
    const mortar = markNamedPart(makeMesh('alchemy_mortar', mortarGeo, matStone));
    mortar.position.set(mx, L.deskH - 0.004 * S, mz);
    const pestleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.04 * S], [0.011 * S, 0.11 * S], [0.015 * S, 0.15 * S], [0, 0.155 * S]
    ], 10);
    const pestle = makeMesh('alchemy_pestle', pestleGeo, matStone);
    pestle.position.set(mx + 0.012 * S, L.deskH + 0.022 * S, mz - 0.008 * S);
    pestle.rotation.set(-0.38, 0.25, -0.42);
    bodyGroup.add(mortar, pestle);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // Cluster of Two Hero Potion Flasks on right-mid (spaced by sum-of-radii + clearance)
    const f1x = L.deskW * 0.28, f1z = -0.05 * S;
    const flaskRoundGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.056 * S, 0.045 * S], [0.052 * S, 0.092 * S],
        [0.018 * S, 0.125 * S], [0.020 * S, 0.165 * S], [0.026 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    const flaskRound = markNamedPart(makeMesh('potion_flask_round', flaskRoundGeo, matGlass));
    flaskRound.position.set(f1x, L.deskH - 0.004 * S, f1z);
    const flaskRoundLiq = makeMesh('potion_liquid_round', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow);
    flaskRoundLiq.scale.set(1, 0.78, 1);
    flaskRoundLiq.position.set(f1x, L.deskH + 0.046 * S, f1z);
    const flaskRoundCork = makeMesh('potion_cork_round', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.017 * S, 0.028 * S], [0, 0.028 * S]], 8), matCork);
    flaskRoundCork.position.set(f1x, L.deskH + 0.168 * S, f1z);
    bodyGroup.add(flaskRound, flaskRoundLiq, flaskRoundCork);
    flaskRoundGeo.dispose();

    const f2x = L.deskW * 0.39, f2z = 0.01 * S;
    const flaskConeGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.016 * S, 0.105 * S],
        [0.016 * S, 0.145 * S], [0.022 * S, 0.152 * S], [0, 0.152 * S]
    ], 12);
    const flaskCone = makeMesh('potion_flask_cone', flaskConeGeo, matGlass);
    flaskCone.position.set(f2x, L.deskH - 0.004 * S, f2z);
    const flaskConeLiq = makeMesh('potion_liquid_cone', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.026 * S, 0.056 * S], [0, 0.056 * S]], 10), matGlowAlt);
    flaskConeLiq.position.set(f2x, L.deskH + 0.004 * S, f2z);
    const flaskConeCork = makeMesh('potion_cork_cone', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.015 * S, 0.024 * S], [0, 0.024 * S]], 8), matCork);
    flaskConeCork.position.set(f2x, L.deskH + 0.145 * S, f2z);
    bodyGroup.add(flaskCone, flaskConeLiq, flaskConeCork);
    flaskConeGeo.dispose();

    // Asymmetric Brass Candle Sconce (front-left corner)
    const cx = -L.deskW * 0.40, cz = -0.04 * S;
    const sconceDish = makeMesh('candle_dish', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.014 * S], [0.038 * S, 0.016 * S], [0, 0.010 * S]], 12), matBrass);
    sconceDish.position.set(cx, L.deskH - 0.002 * S, cz);
    const candleWax = makeMesh('candle_wax', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.105 * S], [0, 0.105 * S]], 10), matParchment);
    candleWax.position.set(cx, L.deskH + 0.008 * S, cz);
    const candleFlame = makeMesh('candle_flame', makeLatheProfile([[0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.030 * S], [0, 0.044 * S]], 8), matGlowAlt, false);
    candleFlame.position.set(cx, L.deskH + 0.112 * S, cz);
    bodyGroup.add(sconceDish, candleWax, candleFlame);

    // 5. Optional Elevated Reagent Hutch & Brass Alembic Distillation Rig (structure toggle)
    let rackGroup = null;
    if (hasAlembicRack) {
        rackGroup = makeGroup('alchemy_reagent_rack_group');
        animGroup.add(rackGroup);

        const rackZ = -L.deskD * 0.5 + L.shelfD * 0.5 + 0.02 * S;
        const rackW = L.deskW - 0.14 * S;
        const shelfTopY = L.deskH + L.shelfH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, makeRoundedBox(0.044 * S, L.shelfH + 0.05 * S, L.shelfD * 0.86, 0.009 * S, 1, 2.5), matWoodDark));
            post.position.set(sgn * (rackW * 0.5 - 0.03 * S), L.deskH + (L.shelfH + 0.05 * S) * 0.5 - 0.012 * S, rackZ);
            rackGroup.add(post);
        }

        const shelfPlank = markNamedPart(makeMesh('rack_top_shelf', makeRoundedBox(rackW + 0.04 * S, L.shelfThick, L.shelfD + 0.02 * S, 0.009 * S, 2, 2.5), matWood));
        shelfPlank.position.set(0, shelfTopY, rackZ);
        const shelfLip = makeMesh('rack_back_gallery', makeRoundedBox(rackW, 0.065 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWoodDark);
        shelfLip.position.set(0, shelfTopY + 0.038 * S, rackZ - L.shelfD * 0.5 + 0.012 * S);
        rackGroup.add(shelfPlank, shelfLip);

        // Rear slatted backboard for back_34 visual richness
        const slatCount = 5;
        for (let i = 0; i < slatCount; i++) {
            const t = (i / (slatCount - 1)) - 0.5;
            const slat = makeMesh(`rack_back_slat_${i + 1}`, makeRoundedBox(0.055 * S, L.shelfH + 0.01 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWood);
            slat.position.set(t * (rackW - 0.18 * S), L.deskH + L.shelfH * 0.5, rackZ - L.shelfD * 0.5 + 0.014 * S);
            rackGroup.add(slat);
        }

        // Brass Alembic Distillation Rig (center-left under & beside rack)
        const ax = -L.deskW * 0.16, az = -0.14 * S;
        const brazier = makeMesh('alembic_brazier', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.062 * S, 0.026 * S], [0.044 * S, 0.030 * S], [0, 0.020 * S]], 12), matIron);
        brazier.position.set(ax, L.deskH - 0.004 * S, az);
        const ember = makeMesh('alembic_ember', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlowAlt, false);
        ember.scale.set(1, 0.55, 1);
        ember.position.set(ax, L.deskH + 0.022 * S, az);
        const ringStand = makeMesh('alembic_ring', new THREE.TorusGeometry(0.058 * S, 0.007 * S, 8, 16), matBrass);
        ringStand.rotation.x = Math.PI * 0.5;
        ringStand.position.set(ax, L.deskH + 0.105 * S, az);
        rackGroup.add(brazier, ember, ringStand);

        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 + 0.4;
            makeStrutBetween(`alembic_leg_${k + 1}`,
                [ax + Math.cos(ang) * 0.068 * S, L.deskH - 0.006 * S, az + Math.sin(ang) * 0.068 * S],
                [ax + Math.cos(ang) * 0.056 * S, L.deskH + 0.105 * S, az + Math.sin(ang) * 0.056 * S],
                0.007 * S, matBrass, { parent: rackGroup, embed: 0.008 * S });
        }

        const retortBulb = markNamedPart(makeMesh('alembic_retort_glass', makeLatheProfile([
            [0, 0], [0.036 * S, 0.01 * S], [0.068 * S, 0.06 * S], [0.062 * S, 0.125 * S], [0.024 * S, 0.165 * S], [0, 0.165 * S]
        ], 14), matGlass));
        retortBulb.position.set(ax, L.deskH + 0.095 * S, az);
        const retortLiq = makeMesh('alembic_retort_liquid', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlow);
        retortLiq.scale.set(1, 0.72, 1);
        retortLiq.position.set(ax, L.deskH + 0.150 * S, az);
        const retortCap = makeMesh('alembic_brass_helm', makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.038 * S, 0.032 * S], [0.024 * S, 0.068 * S], [0, 0.078 * S]
        ], 12), matBrass);
        retortCap.position.set(ax, L.deskH + 0.252 * S, az);
        rackGroup.add(retortBulb, retortLiq, retortCap);

        // Sweeping brass condenser tube into receiving flask
        const rx = ax + 0.22 * S, rz = az + 0.02 * S;
        const tubePts = [
            [ax + 0.012 * S, L.deskH + 0.305 * S, az],
            [ax + 0.075 * S, L.deskH + 0.335 * S, az - 0.01 * S],
            [ax + 0.145 * S, L.deskH + 0.275 * S, az + 0.03 * S],
            [ax + 0.195 * S, L.deskH + 0.195 * S, az + 0.02 * S],
            [rx, L.deskH + 0.125 * S, rz]
        ];
        const condenserTube = markNamedPart(makeMesh('alembic_condenser_tube', makeTaperedTube(tubePts, [0.011 * S, 0.009 * S, 0.008 * S, 0.008 * S, 0.007 * S], 18, 8), matBrass));
        const recvFlask = makeMesh('alembic_receiver_flask', makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.044 * S, 0.036 * S], [0.016 * S, 0.095 * S], [0.018 * S, 0.130 * S], [0, 0.130 * S]
        ], 12), matGlass);
        recvFlask.position.set(rx, L.deskH - 0.004 * S, rz);
        const recvLiq = makeMesh('alembic_receiver_liquid', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10), matGlow);
        recvLiq.position.set(rx, L.deskH + 0.004 * S, rz);
        rackGroup.add(condenserTube, recvFlask, recvLiq);

        // Upper shelf reagent vials + tilted herbarium tomes
        const shelfBaseY = shelfTopY + L.shelfThick * 0.5 - 0.004 * S;
        const vialXs = [-rackW * 0.34, -rackW * 0.22, -rackW * 0.10, rackW * 0.06];
        for (const [idx, vx] of vialXs.entries()) {
            const vH = (0.095 + (idx % 2) * 0.032) * S;
            const vMesh = makeMesh(`shelf_vial_${idx + 1}`, makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.026 * S, vH * 0.55], [0.011 * S, vH * 0.82], [0.014 * S, vH], [0, vH]
            ], 10), idx % 2 === 0 ? matGlow : matGlowAlt);
            vMesh.position.set(vx, shelfBaseY, rackZ + 0.015 * S);
            const vCork = makeMesh(`shelf_vial_cork_${idx + 1}`, makeLatheProfile([[0, 0], [0.009 * S, 0], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 8), matCork);
            vCork.position.set(vx, shelfBaseY + vH - 0.004 * S, rackZ + 0.015 * S);
            rackGroup.add(vMesh, vCork);
        }

        const tome1 = makeMesh('shelf_tome_1', makeRoundedBox(0.036 * S, 0.155 * S, 0.125 * S, 0.006 * S, 1, 2.5), matLeather);
        tome1.position.set(rackW * 0.34, shelfBaseY + 0.077 * S, rackZ);
        const tome2 = makeMesh('shelf_tome_2', makeRoundedBox(0.032 * S, 0.140 * S, 0.118 * S, 0.006 * S, 1, 2.5), matWoodDark);
        tome2.position.set(rackW * 0.285, shelfBaseY + 0.070 * S, rackZ);
        tome2.rotation.z = -0.14;
        rackGroup.add(tome1, tome2);
    }

    rivetGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.018 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.deskW * 0.16, L.deskH, 0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasAlembicRack && rackGroup) {
        addSocket('top_stack', animGroup, [0, L.deskH + L.shelfH + L.shelfThick * 0.5, -L.deskD * 0.5 + L.shelfD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addAutoCollider(bodyGroup, { name: 'col_alchemy_desk', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(rackGroup, { name: 'col_alchemy_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        addAutoCollider(animGroup, { name: 'col_alchemy_desk', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}