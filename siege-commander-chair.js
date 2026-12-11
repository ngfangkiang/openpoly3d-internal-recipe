// Asset: siege_commander_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'siege_commander_chair',
    name: 'Siege Commander Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'openable_drawer', 'hinged_compartment', 'war_room_prop'],
    sceneTags: ['chair', 'throne', 'siege', 'commander', 'furniture', 'medieval', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'oak_royal', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.76, step: 0.04 },
        hasWarLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Crimson Command', values: { colorway: 'iron_crimson', accentColor: '', seatWidth: 0.64, hasWarLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Chair', values: { colorway: 'oak_royal', accentColor: '', seatWidth: 0.54, hasWarLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Siege Throne', values: { colorway: 'obsidian_gold', accentColor: '', seatWidth: 0.76, hasWarLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Siege Watch', values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', seatWidth: 0.66, hasWarLantern: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal War-Room Seat', values: { colorway: 'oak_royal', accentColor: '#00E5FF', seatWidth: 0.70, hasWarLantern: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_war_map_table', 'commander_banner_stand', 'armored_scroll_chest', 'siege_camp_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'oak_royal', 'obsidian_gold'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.76, 0.64);
    const hasWarLantern = options.hasWarLantern !== undefined ? Boolean(options.hasWarLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasWarLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: {
            wood: '#6E4726', leather: '#5A3A22', cloth: '#C93B4B',
            iron: '#3A414A', brass: '#D4A24C', parchment: '#EFE1C0', glow: '#FF9E2C'
        },
        oak_royal: {
            wood: '#8C5E35', leather: '#4B3220', cloth: '#2F6FD6',
            iron: '#4A5260', brass: '#DEB158', parchment: '#F3E7CC', glow: '#FFF0A0'
        },
        obsidian_gold: {
            wood: '#3E3834', leather: '#2C282B', cloth: '#7A2E4D',
            iron: '#282E36', brass: '#E2B450', parchment: '#E8D9B5', glow: '#FF7B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.56 * S;
    const seatH = 0.46 * S;
    const cushionH = 0.075 * S;
    const apronH = 0.13 * S;
    const apronTopY = seatH - cushionH + 0.015 * S;
    const apronBotY = apronTopY - apronH;

    const L = strictLayout({
        S, seatW, seatD, seatH, cushionH, apronH,
        apronTopY, apronBotY, apronMidY: (apronTopY + apronBotY) * 0.5,
        legH: apronTopY + 0.012 * S,
        legX: seatW * 0.5 - 0.055 * S,
        legZ: seatD * 0.5 - 0.055 * S,
        armH: seatH + 0.22 * S,
        backTopY: seatH + 0.72 * S,
        backZ: -seatD * 0.5 + 0.045 * S,
        drawerW: seatW - 0.17 * S,
        drawerH: apronH - 0.026 * S,
        drawerD: seatD - 0.12 * S,
        drawerStroke: 0.28 * S,
        boxW: 0.115 * S, boxH: 0.056 * S, boxD: 0.165 * S,
        rMedallion: 0.088 * S, rCompass: 0.036 * S, rRivet: 0.0085 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_chair_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chair_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_chair_parchment', 'secondary_trim', {
        color: pal.parchment, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_siege_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.brass; ctx.lineWidth = w * 0.055;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - w * 0.16, cy - h * 0.16, w * 0.32, h * 0.38);
        for (let i = -1; i <= 1; i++) {
            ctx.fillRect(cx + i * w * 0.12 - w * 0.04, cy - h * 0.26, w * 0.08, h * 0.12);
        }
        ctx.fillStyle = pal.iron;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.22, w * 0.075, Math.PI, 0);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    const decalMap = makeCanvasDecal('decal_siege_map', (ctx, w, h) => {
        ctx.fillStyle = '#EFE1C0'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726'; ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(110,71,38,0.28)'; ctx.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
            ctx.beginPath(); ctx.moveTo(18 + i * (w - 36) / 6, 18); ctx.lineTo(18 + i * (w - 36) / 6, h - 18); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(18, 18 + i * (h - 36) / 6); ctx.lineTo(w - 18, 18 + i * (h - 36) / 6); ctx.stroke();
        }
        ctx.strokeStyle = '#3A414A'; ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.34, h * 0.28, w * 0.32, h * 0.26);
        ctx.strokeStyle = '#C93B4B'; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(w * 0.18, h * 0.78); ctx.quadraticCurveTo(w * 0.34, h * 0.62, w * 0.46, h * 0.56); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w * 0.80, h * 0.74); ctx.quadraticCurveTo(w * 0.68, h * 0.60, w * 0.56, h * 0.55); ctx.stroke();
        ctx.fillStyle = '#3A414A'; ctx.font = 'bold 34px Georgia, serif'; ctx.textAlign = 'center';
        ctx.fillText('SIEGE SECTOR IV', w * 0.5, 76, w - 80);
    }, { size: 512, roughness: 0.82, metalness: 0.02 });

    const decalCompass = makeCanvasDecal('decal_siege_compass', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3A414A'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.68); ctx.lineTo(cx + r * 0.16, cy); ctx.lineTo(cx - r * 0.16, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath(); ctx.moveTo(cx, cy + r * 0.68); ctx.lineTo(cx + r * 0.16, cy); ctx.lineTo(cx - r * 0.16, cy); ctx.closePath(); ctx.fill();
        ctx.font = 'bold 38px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - r * 0.55, w * 0.3);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_cloth) matByName.mat_chair_cloth.color.set(p.cloth);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.25);
            setNightEmissive(matByName.mat_chair_glow, g, 1.60);
        }
    });

    // 1. Turned Siege Legs, Brass Sabatons & Continuous H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.045 * S], [0.025 * S, 0.08 * S],
        [0.030 * S, 0.22 * S], [0.035 * S, L.legH - 0.04 * S], [0.032 * S, L.legH], [0, L.legH]
    ], 12);
    const sabatonGeo = makeLatheProfile([
        [0, 0], [0.031 * S, 0], [0.035 * S, 0.052 * S], [0.029 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tag = `${sTag}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX, lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const sab = makeMesh(`chair_sabaton_${tag}`, sabatonGeo, matIron);
            sab.position.set(lx, 0, lz);
            animGroup.add(leg, sab);
        }
        makeStrutBetween(`chair_stretcher_side_${sTag}`, [sx * L.legX, 0.13 * S, -L.legZ], [sx * L.legX, 0.13 * S, L.legZ], 0.017 * S, matWood, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`chair_gusset_brace_${sTag}`, [sx * L.legX, 0.13 * S, L.legZ - 0.04 * S], [sx * L.legX, L.apronBotY + 0.02 * S, 0.04 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    }
    makeStrutBetween('chair_stretcher_center', [-L.legX, 0.13 * S, -0.02 * S], [L.legX, 0.13 * S, -0.02 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('chair_stretcher_rear', [-L.legX, 0.144 * S, -L.legZ], [L.legX, 0.144 * S, -L.legZ], 0.016 * S, matWood, { parent: animGroup, embed: 0.018 * S });
    legGeo.dispose(); sabatonGeo.dispose();

    // 2. Under-Seat Deck, Recessed Side/Rear Aprons & Forged Corner Brackets
    const seatDeck = markNamedPart(makeMesh('chair_seat_deck', makeRoundedBox(L.seatW, 0.032 * S, L.seatD, 0.010 * S, 2, L.smooth), matWood));
    seatDeck.position.set(0, L.apronTopY - 0.014 * S, 0);
    animGroup.add(seatDeck);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_${sTag}`, makeRecessedPanel(0.036 * S, L.apronH, L.seatD - 0.12 * S, 0.022 * S, 0.012 * S, 0.005 * S, { face: sx > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sx * (L.legX - 0.006 * S), L.apronMidY, 0);
        const cornerBand = makeMesh(`chair_corner_strap_${sTag}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.068 * S, 0.005 * S, 1, 2.5), matIron);
        cornerBand.position.set(sx * (L.legX + 0.002 * S), L.apronTopY - 0.018 * S, L.legZ - 0.002 * S);
        const riv = makeMesh(`chair_corner_rivet_${sTag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.legX + 0.025 * S), L.apronTopY - 0.018 * S, L.legZ - 0.002 * S);
        animGroup.add(sideApron, cornerBand, riv);
    }
    const rearApron = makeMesh('chair_apron_rear', makeRecessedPanel(L.seatW - 0.12 * S, L.apronH, 0.036 * S, 0.022 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood);
    rearApron.position.set(0, L.apronMidY, -L.legZ + 0.006 * S);
    const frontRailBot = makeMesh('chair_front_rail_bot', makeRoundedBox(L.seatW - 0.10 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5), matIron);
    frontRailBot.position.set(0, L.apronBotY + 0.008 * S, L.legZ - 0.006 * S);
    animGroup.add(rearApron, frontRailBot);

    // 3. Sliding Under-Seat Tactical Map Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_map_pivot', animGroup, [0, L.apronMidY + 0.008 * S, L.seatD * 0.5 - 0.048 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_map_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_map_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const pullPlate = makeMesh('chair_drawer_pull_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.6)), matBrass);
    pullPlate.position.set(0, 0, 0.022 * S);
    const pullRing = makeMesh('chair_drawer_pull_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matBrass);
    pullRing.position.set(0, -0.012 * S, 0.032 * S);
    pullRing.rotation.x = 0.25;

    const mapSheet = makeMesh('chair_tactical_map_sheet', makeRoundedBox(L.drawerW * 0.76, 0.008 * S, L.drawerD * 0.68, 0.002 * S, 1, 2.6), matParchment);
    mapSheet.position.set(-0.02 * S, -L.drawerH * 0.5 + 0.024 * S, -L.drawerD * 0.52);
    mountSurfaceDecal('decal_map_top', mapSheet, decalMap, [L.drawerW * 0.72, L.drawerD * 0.64], { face: '+y', surfaceOffset: 0.0045 });

    const scrollGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.02 * S], [0.017 * S, L.drawerD * 0.56], [0.020 * S, L.drawerD * 0.58], [0, L.drawerD * 0.58]], 10);
    const scrollMesh = makeMesh('chair_drawer_scroll', scrollGeo, matParchment);
    scrollMesh.rotation.set(Math.PI * 0.5, 0.04 * (rand() - 0.5), 0);
    scrollMesh.position.set(L.drawerW * 0.28, -L.drawerH * 0.5 + 0.042 * S, -L.drawerD * 0.76);
    const scrollBand = makeMesh('chair_scroll_ribbon', new THREE.CylinderGeometry(0.0195 * S, 0.0195 * S, 0.026 * S, 10), matCloth);
    scrollBand.rotation.x = Math.PI * 0.5;
    scrollBand.position.set(L.drawerW * 0.28, -L.drawerH * 0.5 + 0.042 * S, -L.drawerD * 0.47);
    drawerOff.add(drawerBox, drawerFront, pullPlate, pullRing, mapSheet, scrollMesh, scrollBand);
    scrollGeo.dispose();

    // 4. Plump Quilted Leather Seat Cushion & Waterfall Bolster
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW - 0.05 * S, L.cushionH, L.seatD - 0.07 * S, 0.028 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.015 * S);
    const bolsterGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.012 * S], [0.036 * S, L.seatW - 0.11 * S], [0.032 * S, L.seatW - 0.08 * S], [0, L.seatW - 0.07 * S]], 12);
    const frontBolster = makeMesh('chair_seat_bolster', bolsterGeo, matLeather);
    frontBolster.rotation.z = Math.PI * 0.5;
    frontBolster.position.set((L.seatW - 0.07 * S) * 0.5, L.seatH - 0.036 * S, L.seatD * 0.5 - 0.055 * S);
    const seatSkirt = makeMesh('chair_seat_cloth_trim', makeRoundedBox(L.seatW - 0.02 * S, 0.022 * S, L.seatD - 0.02 * S, 0.008 * S, 2, 2.4), matCloth);
    seatSkirt.position.set(0, L.apronTopY + 0.006 * S, 0);
    animGroup.add(seatCushion, frontBolster, seatSkirt);
    bolsterGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const stud = makeMesh(`chair_seat_stud_${i + 2}`, rivetGeo, matBrass);
        stud.position.set(i * (L.seatW * 0.16), L.apronTopY + 0.006 * S, L.seatD * 0.5 - 0.008 * S);
        animGroup.add(stud);
    }

    // 5. Armrest Posts, Sculpted Armrests & Hinged Right-Side Dispatch Box (lid_pivot)
    const armPostH = L.armH - L.apronTopY - 0.015 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.035 * S], [0.022 * S, armPostH * 0.5],
        [0.030 * S, armPostH * 0.65], [0.026 * S, armPostH], [0, armPostH]
    ], 12);
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`chair_arm_post_${sTag}`, armPostGeo, matWood));
        post.position.set(sx * L.legX, L.apronTopY - 0.005 * S, L.legZ - 0.02 * S);
        const armRail = markNamedPart(makeMesh(`chair_armrest_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.040 * S, L.seatD - 0.04 * S, 0.014 * S, 2, L.smooth)), matWood));
        armRail.position.set(sx * L.legX, L.armH, -0.01 * S);
        const armPad = makeMesh(`chair_arm_pad_${sTag}`, makeRoundedBox(0.068 * S, 0.020 * S, L.seatD * 0.56, 0.009 * S, 2, 2.2), matLeather);
        armPad.position.set(sx * L.legX, L.armH + 0.022 * S, -0.05 * S);
        const armCap = makeMesh(`chair_arm_cap_${sTag}`, makeRoundedBox(0.096 * S, 0.046 * S, 0.042 * S, 0.009 * S, 2, 2.5), matIron);
        armCap.position.set(sx * L.legX, L.armH, L.seatD * 0.5 - 0.04 * S);
        animGroup.add(post, armRail, armPad, armCap);
    }
    armPostGeo.dispose();

    const boxX = -L.legX, boxY = L.armH + 0.020 * S + L.boxH * 0.5, boxZ = 0.085 * S;
    const dispatchBox = markNamedPart(makeMesh('chair_dispatch_box', makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.014 * S, L.boxH * 0.72, 0.005 * S, { upAxis: '+y' }), matIron));
    dispatchBox.position.set(boxX, boxY, boxZ);
    const compassBezelGeo = makeLatheProfile([[0, 0], [L.rCompass, 0], [L.rCompass, 0.016 * S], [L.rCompass * 0.85, 0.018 * S], [0, 0.018 * S]], 16);
    const compassBezel = makeMesh('chair_dispatch_compass', compassBezelGeo, matBrass);
    compassBezel.position.set(boxX, L.armH + 0.030 * S, boxZ);
    mountSurfaceDecal('decal_compass_face', compassBezel, decalCompass, [L.rCompass * 1.72, L.rCompass * 1.72], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });
    animGroup.add(dispatchBox, compassBezel);
    compassBezelGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [boxX, L.armH + 0.020 * S + L.boxH, boxZ - L.boxD * 0.5 + 0.006 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (88 * Math.PI / 180), 0, 0] });
    const lidSlab = markNamedPart(makeMesh('chair_dispatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, 0.018 * S, L.boxD + 0.008 * S, 0.006 * S, 2, 2.4)), matWood));
    lidSlab.position.set(0, 0.008 * S, L.boxD * 0.5 - 0.004 * S);
    const lidStrap = makeMesh('chair_dispatch_lid_strap', makeRoundedBox(0.026 * S, 0.022 * S, L.boxD + 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    lidStrap.position.set(0, 0.009 * S, L.boxD * 0.5 - 0.004 * S);
    lidOff.add(lidSlab, lidStrap);

    // 6. High-Back Siege Backrest, Tufted Cushion, Crest Medallion & Detailed Rear Panel
    const stileH = L.backTopY - L.apronBotY;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`chair_back_stile_${sTag}`, makeRoundedBox(0.068 * S, stileH, 0.066 * S, 0.014 * S, 2, L.smooth), matWood));
        stile.position.set(sx * L.legX, L.apronBotY + stileH * 0.5, L.backZ - 0.018 * S);
        stile.rotation.x = -0.07;
        const collar = makeMesh(`chair_stile_collar_${sTag}`, makeRoundedBox(0.078 * S, 0.044 * S, 0.076 * S, 0.008 * S, 2, 2.5), matIron);
        collar.position.set(sx * L.legX, L.armH + 0.01 * S, L.backZ - 0.008 * S);
        collar.rotation.x = -0.07;
        animGroup.add(stile, collar);
    }

    const backCoreH = L.backTopY - L.seatH - 0.02 * S;
    const backCoreY = L.seatH + backCoreH * 0.5 + 0.01 * S;
    const backCore = markNamedPart(makeMesh('chair_back_panel', makeRoundedBox(L.seatW - 0.10 * S, backCoreH, 0.046 * S, 0.012 * S, 2, L.smooth), matWood));
    backCore.position.set(0, backCoreY, L.backZ - 0.018 * S);
    backCore.rotation.x = -0.07;

    const crestRail = markNamedPart(makeMesh('chair_crest_arch', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.03 * S, 0.095 * S, 0.078 * S, 0.022 * S, 2, 2.2)), matWood));
    crestRail.position.set(0, L.backTopY + 0.015 * S, L.backZ - 0.046 * S);
    crestRail.rotation.x = -0.07;
    const crestTrim = makeMesh('chair_crest_iron_trim', makeRoundedBox(L.seatW + 0.042 * S, 0.030 * S, 0.086 * S, 0.008 * S, 2, 2.5), matIron);
    crestTrim.position.set(0, L.backTopY + 0.056 * S, L.backZ - 0.048 * S);
    crestTrim.rotation.x = -0.07;

    const backCushion = markNamedPart(makeMesh('chair_back_cushion', makeRoundedBox(L.seatW - 0.16 * S, backCoreH * 0.78, 0.068 * S, 0.026 * S, 3, 2.2), matLeather));
    backCushion.position.set(0, backCoreY - 0.02 * S, L.backZ + 0.024 * S);
    backCushion.rotation.x = -0.07;
    animGroup.add(backCore, crestRail, crestTrim, backCushion);

    for (const bx of [-0.11 * S, 0.11 * S]) {
        for (const by of [-0.11 * S, 0.11 * S]) {
            const tuft = makeMesh(`chair_back_tuft_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            tuft.position.set(bx, backCoreY - 0.02 * S + by, L.backZ + 0.058 * S - by * 0.07);
            animGroup.add(tuft);
        }
    }

    const medallionGeo = makeLatheProfile([[0, 0], [L.rMedallion, 0], [L.rMedallion, 0.020 * S], [L.rMedallion * 0.88, 0.026 * S], [0, 0.026 * S]], 20);
    const crestMedallion = markNamedPart(makeMesh('chair_crest_medallion', medallionGeo, matBrass));
    crestMedallion.rotation.x = Math.PI * 0.5 - 0.07;
    crestMedallion.position.set(0, L.backTopY + 0.018 * S, L.backZ - 0.010 * S);
    mountSurfaceDecal('decal_crest_front', crestMedallion, decalCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });
    animGroup.add(crestMedallion);
    medallionGeo.dispose();

    // Rear Backrest Detail (BACK 3/4 Polish): Recessed Wainscot, Forged X-Bracing & Slung Campaign Roll
    const rearPanel = makeMesh('chair_back_rear_wainscot', makeRecessedPanel(L.seatW - 0.16 * S, backCoreH * 0.84, 0.028 * S, 0.024 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood);
    rearPanel.position.set(0, backCoreY, L.backZ - 0.044 * S);
    rearPanel.rotation.x = -0.07;
    animGroup.add(rearPanel);

    const xSpan = L.seatW * 0.34, yLow = L.seatH + 0.08 * S, yHigh = L.backTopY - 0.09 * S;
    const zLow = L.backZ - 0.052 * S, zHigh = L.backZ - 0.090 * S;
    makeStrutBetween('chair_rear_xbrace_a', [-xSpan, yLow, zLow], [xSpan, yHigh, zHigh], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('chair_rear_xbrace_b', [xSpan, yLow, zLow], [-xSpan, yHigh, zHigh], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    const rearBoss = makeMesh('chair_rear_xbrace_boss', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    rearBoss.position.set(0, (yLow + yHigh) * 0.5, (zLow + zHigh) * 0.5 - 0.006 * S);
    animGroup.add(rearBoss);

    const capeRollGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.01 * S], [0.046 * S, L.seatW * 0.66], [0.042 * S, L.seatW * 0.68], [0, L.seatW * 0.69]], 12);
    const capeRoll = makeMesh('chair_rear_cloak_roll', capeRollGeo, matCloth);
    capeRoll.rotation.z = Math.PI * 0.5;
    capeRoll.position.set(L.seatW * 0.345, L.seatH + 0.02 * S, L.backZ - 0.075 * S);
    animGroup.add(capeRoll);
    capeRollGeo.dispose();

    for (const sx of [-1, 1]) {
        const strap = makeMesh(`chair_rear_roll_strap_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.047 * S, 0.007 * S, 6, 14), matLeather);
        strap.rotation.y = Math.PI * 0.5;
        strap.position.set(sx * L.seatW * 0.22, L.seatH + 0.02 * S, L.backZ - 0.075 * S);
        animGroup.add(strap);
    }

    // 7. Structure Knob: Asymmetric Siege War-Lantern Gibbet + Heraldic Pennant (hasWarLantern)
    const finialGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.025 * S], [0.022 * S, 0.06 * S], [0.028 * S, 0.095 * S], [0, 0.135 * S]], 12);
    if (hasWarLantern) {
        const gx = L.legX, gy = L.backTopY + 0.04 * S, gz = L.backZ - 0.052 * S;
        const gibbetArm = markNamedPart(makeMesh('chair_lantern_gibbet', makeTaperedTube([
            [gx, gy - 0.04 * S, gz],
            [gx + 0.02 * S, gy + 0.16 * S, gz - 0.01 * S],
            [gx + 0.09 * S, gy + 0.28 * S, gz + 0.04 * S],
            [gx + 0.16 * S, gy + 0.25 * S, gz + 0.08 * S]
        ], [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8), matIron));
        animGroup.add(gibbetArm);

        const lx = gx + 0.16 * S, ly = gy + 0.13 * S, lz = gz + 0.08 * S;
        makeStrutBetween('chair_lantern_chain', [lx, gy + 0.25 * S, lz], [lx, ly + 0.075 * S, lz], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        const capGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.044 * S, 0.038 * S], [0.020 * S, 0.068 * S], [0, 0.078 * S]], 8);
        const baseGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.052 * S, 0.022 * S], [0, 0.024 * S]], 8);
        const lCap = makeMesh('chair_lantern_cap', capGeo, matBrass);
        lCap.position.set(lx, ly + 0.030 * S, lz);
        const lBase = makeMesh('chair_lantern_base', baseGeo, matBrass);
        lBase.position.set(lx, ly - 0.072 * S, lz);
        const lGlass = makeMesh('chair_lantern_glass', new THREE.CylinderGeometry(0.042 * S, 0.038 * S, 0.082 * S, 8), matGlass, false);
        lGlass.position.set(lx, ly - 0.010 * S, lz);
        animGroup.add(lCap, lBase, lGlass);
        capGeo.dispose(); baseGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            const cx = lx + Math.cos(ang) * 0.044 * S, cz = lz + Math.sin(ang) * 0.044 * S;
            makeStrutBetween(`chair_lantern_bar_${k}`, [cx, ly - 0.054 * S, cz], [cx, ly + 0.036 * S, cz], 0.0045 * S, matIron, { parent: animGroup, embed: 0.006 * S });
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lx, ly - 0.012 * S, lz], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
        }));
        const flameCore = makeMesh('chair_lantern_flame_core', new THREE.OctahedronGeometry(0.022 * S, 1), matGlow, false);
        corePivot.add(flameCore);

        const rx = -L.legX;
        makeStrutBetween('chair_pennant_pole', [rx, gy - 0.03 * S, gz], [rx, gy + 0.24 * S, gz - 0.01 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.014 * S });
        const spearTip = makeMesh('chair_pennant_finial', finialGeo, matBrass);
        spearTip.position.set(rx, gy + 0.23 * S, gz - 0.01 * S);
        const pennantGeo = makeSubdividedSheet(0.11 * S, 0.18 * S, 0.006 * S, { segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: -0.025 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false });
        const pennant = makeMesh('chair_heraldic_pennant', pennantGeo, matCloth);
        pennant.position.set(rx - 0.06 * S, gy + 0.21 * S, gz - 0.01 * S);
        pennant.rotation.y = 0.22;
        animGroup.add(spearTip, pennant);
    } else {
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`chair_stile_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * L.legX, L.backTopY + 0.028 * S, L.backZ - 0.052 * S);
            animGroup.add(fin);
        }
    }
    finialGeo.dispose(); rivetGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', lidOff, [0, 0.018 * S, L.boxD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, (L.armH + 0.03 * S) * 0.5, 0],
        halfExtents: [L.seatW * 0.5 + 0.02 * S, (L.armH + 0.03 * S) * 0.5, L.seatD * 0.5 + 0.02 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.seatH + L.backTopY + 0.06 * S) * 0.5, L.backZ - 0.02 * S],
        halfExtents: [L.seatW * 0.5 + 0.02 * S, (L.backTopY - L.seatH + 0.08 * S) * 0.5, 0.085 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}