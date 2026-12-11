// Asset: pub_bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan pub bar counter with wainscoted facade, brass foot rail, triple draft tap tower, outward rear doors, and sliding utensil drawer.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_main_pivot, lever_pivot) | Align: bottom-only

export const meta = {
    id: 'pub_bar_counter',
    name: 'Pub Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pub', 'bar', 'counter', 'tavern', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_copper', 'emerald_pub'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.80, step: 0.10 },
        hasTapTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Mahogany Pub',
            values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.20, hasTapTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bistro Counter',
            values: { colorway: 'oak_copper', accentColor: '', widthSpan: 1.70, hasTapTower: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Taproom Open',
            values: { colorway: 'emerald_pub', accentColor: '', widthSpan: 2.80, hasTapTower: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Last Call Warm Glow',
            values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 2.40, hasTapTower: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cocktail Lounge Bar',
            values: { colorway: 'emerald_pub', accentColor: '#FFD166', widthSpan: 2.10, hasTapTower: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pub_bar_stool', 'pub_back_bar_shelf', 'pub_oak_barrel_table', 'pub_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_copper', 'emerald_pub'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.80, 2.20);
    const hasTapTower = options.hasTapTower !== undefined ? Boolean(options.hasTapTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTapTower, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6B3A24', woodDark: '#472416', trim: '#D4A24C', leather: '#52281D',
            steel: '#B8C4D0', shade: '#2E6F40', glow: '#FF9E2C', crestBg: '#3A1D12'
        },
        oak_copper: {
            wood: '#9C6B3F', woodDark: '#6E4726', trim: '#C87846', leather: '#4A3628',
            steel: '#C4CDD6', shade: '#C93B4B', glow: '#FFB347', crestBg: '#4E311A'
        },
        emerald_pub: {
            wood: '#284C3B', woodDark: '#5C3720', trim: '#DCB054', leather: '#3B2318',
            steel: '#B6C2CE', shade: '#F2E5C6', glow: '#FFD166', crestBg: '#1C3529'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        barH: 1.06 * S,
        barD: 0.78 * S,
        bodyW: (widthSpan - 0.14) * S,
        bodyD: 0.56 * S,
        plinthH: 0.14 * S,
        topThick: 0.068 * S,
        topOverhangFront: 0.14 * S,
        bodyH: (1.06 - 0.14 - 0.068) * S,
        railY: 0.18 * S,
        railZ: (0.56 * 0.5 + 0.14) * S,
        rRail: 0.022 * S,
        drawerW: Math.min(0.68, widthSpan * 0.30) * S,
        drawerH: 0.125 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        doorW: Math.min(0.46, (widthSpan - 0.30) * 0.28) * S,
        doorH: 0.58 * S,
        doorThick: 0.032 * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_bar_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03 });
    const matWoodDark = makeMat('mat_bar_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_bar_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matShade = makeMat('mat_bar_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.34, metalness: 0.06 });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#CFEBF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matAmberAle = makeMat('mat_bar_amber_ale', 'primary_surface', { color: '#D67D1A', roughness: 0.14, metalness: 0.04 });
    const matBottleGreen = makeMat('mat_bar_bottle_green', 'primary_surface', { color: '#2B6E44', roughness: 0.14, metalness: 0.08 });
    const matBottleRuby = makeMat('mat_bar_bottle_ruby', 'primary_surface', { color: '#8C2733', roughness: 0.14, metalness: 0.08 });
    const matFoam = makeMat('mat_bar_foam', 'cloth_accent', { color: '#FFF6E5', roughness: 0.88, metalness: 0.0 });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPubCrest = makeCanvasDecal('mat_pub_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.crestBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 56px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CROWN & CASK', w * 0.5, h * 0.40, w * 0.82);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('EST. 1894 • DRAFT ALE', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18, transparent: false });

    const matTapBadge = makeCanvasDecal('mat_tap_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1810';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B252';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.fillStyle = '#FFAE34';
        ctx.font = 'bold 52px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALE', w * 0.5, h * 0.44, w * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('5.4%', w * 0.5, h * 0.70, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.trim);
        if (matByName.mat_bar_leather) matByName.mat_bar_leather.color.set(p.leather);
        if (matByName.mat_bar_lamp_shade) matByName.mat_bar_lamp_shade.color.set(p.shade);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bar_glow, g, 1.55);
        }
        if (matByName.mat_tap_badge_decal) {
            setNightEmissive(matByName.mat_tap_badge_decal, g, 0.45);
        }
    });

    // 1. Plinth Base & Warm Under-Counter Glow Strip
    const plinth = markNamedPart(makeMesh('bar_plinth_base', makeRoundedBox(L.bodyW + 0.04 * S, L.plinthH, L.bodyD + 0.04 * S, 0.014 * S, 2, L.smoothness), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const toeGlow = makeMesh('bar_toekick_glow_strip', makeRoundedBox(L.bodyW - 0.14 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    toeGlow.position.set(0, L.plinthH + 0.012 * S, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(toeGlow);

    // 2. Main Cabinet Carcass with True Recessed Rear Service Cavity (-Z)
    const carcassY = L.plinthH + L.bodyH * 0.5;
    const rearCavity = markNamedPart(makeMesh(
        'bar_cabinet_carcass',
        makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.075 * S, L.bodyD * 0.72, 0.012 * S, { face: '-z' }),
        matWood
    ));
    rearCavity.position.set(0, carcassY, 0);
    animGroup.add(rearCavity);

    // Interior shelf & divider inside rear cavity
    const innerW = L.bodyW - 0.16 * S;
    const innerShelf = makeMesh('bar_interior_shelf', makeRoundedBox(innerW, 0.028 * S, L.bodyD * 0.64, 0.006 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, L.plinthH + 0.34 * S, -0.05 * S);
    const innerUpperDeck = makeMesh('bar_interior_upper_deck', makeRoundedBox(innerW, 0.028 * S, L.bodyD * 0.64, 0.006 * S, 1, 2.5), matWoodDark);
    innerUpperDeck.position.set(0, L.plinthH + L.doorH + 0.03 * S, -0.05 * S);
    animGroup.add(innerShelf, innerUpperDeck);

    // 3. Front Guest Facade (+Z): 4 Pilasters, 3 Wainscoting Bays, Corner Rivets, and Pub Crest Plaque
    const bayCount = 3;
    const pilasterW = 0.075 * S;
    const pilasterD = 0.042 * S;
    const usableFrontW = L.bodyW - 0.08 * S;
    const bayW = (usableFrontW - pilasterW * (bayCount + 1)) / bayCount;
    const bayH = L.bodyH - 0.12 * S;
    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i <= bayCount; i++) {
        const px = -usableFrontW * 0.5 + pilasterW * 0.5 + i * (bayW + pilasterW);
        const pilaster = makeMesh(`bar_front_pilaster_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.bodyH - 0.02 * S, pilasterD, 0.010 * S, 2, L.smoothness)), matWoodDark);
        pilaster.position.set(px, carcassY, L.bodyD * 0.5 + pilasterD * 0.35);
        const cap = makeMesh(`bar_pilaster_cap_${i}`, makeRoundedBox(pilasterW + 0.024 * S, 0.045 * S, pilasterD + 0.018 * S, 0.008 * S, 1, 2.5), matBrass);
        cap.position.set(px, L.plinthH + L.bodyH - 0.035 * S, L.bodyD * 0.5 + pilasterD * 0.35);
        const foot = makeMesh(`bar_pilaster_foot_${i}`, makeRoundedBox(pilasterW + 0.022 * S, 0.045 * S, pilasterD + 0.016 * S, 0.008 * S, 1, 2.5), matWoodDark);
        foot.position.set(px, L.plinthH + 0.03 * S, L.bodyD * 0.5 + pilasterD * 0.35);
        animGroup.add(pilaster, cap, foot);
    }

    let centerBayMesh = null;
    for (let b = 0; b < bayCount; b++) {
        const bx = -usableFrontW * 0.5 + pilasterW + bayW * 0.5 + b * (bayW + pilasterW);
        const bayPanel = markNamedPart(makeMesh(
            `bar_wainscot_bay_${b}`,
            makeRecessedPanel(bayW - 0.016 * S, bayH, 0.032 * S, 0.045 * S, 0.016 * S, 0.007 * S, { face: '+z' }),
            matWood
        ));
        bayPanel.position.set(bx, carcassY, L.bodyD * 0.5 + 0.012 * S);
        animGroup.add(bayPanel);
        if (b === 1) centerBayMesh = bayPanel;

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`bar_bay_${b}_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass, false);
                stud.position.set(bx + sx * (bayW * 0.5 - 0.030 * S), carcassY + sy * (bayH * 0.5 - 0.024 * S), L.bodyD * 0.5 + 0.028 * S);
                animGroup.add(stud);
            }
        }
    }
    rivetGeo.dispose();

    // Front Pub Crest Plaque mounted strictly IN FRONT of center wainscoting bay via mountOnBounds
    if (centerBayMesh) {
        const plaqueW = Math.min(bayW * 0.78, 0.46 * S);
        const plaqueH = 0.22 * S;
        const plaqueFrame = markNamedPart(makeMesh('bar_front_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.007 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, centerBayMesh, '+z', -0.002 * S, [0, 0.04 * S, 0], animGroup);
        mountSurfaceDecal('bar_front_crest_decal', plaqueFrame, matPubCrest, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045 });
    }

    // Side Wainscoting Panels (+/-X)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bar_side_panel_${sideTag}`,
            makeRecessedPanel(0.030 * S, bayH, L.bodyD - 0.10 * S, 0.042 * S, 0.015 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.010 * S), carcassY, 0);
        animGroup.add(sidePanel);
    }

    // 4. Brass Foot Rail (+Z Guest Side) with Floor-to-Plinth Brackets & Flanges
    const railHalfW = L.bodyW * 0.5 - 0.06 * S;
    makeStrutBetween('bar_brass_foot_rail', [-railHalfW, L.railY, L.railZ], [railHalfW, L.railY, L.railZ], L.rRail, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 12 });
    const flangeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const endCapGeo = makeLatheProfile([[0, 0], [L.rRail * 1.18, 0], [L.rRail * 1.18, 0.020 * S], [0, 0.026 * S]], 10);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`bar_rail_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sx * railHalfW, L.railY, L.railZ);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
    }
    for (const [idx, fx] of [-railHalfW + 0.06 * S, 0, railHalfW - 0.06 * S].entries()) {
        makeStrutBetween(`bar_rail_post_${idx}`, [fx, 0.01 * S, L.railZ], [fx, L.railY, L.railZ], 0.015 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`bar_rail_brace_${idx}`, [fx, L.railY, L.railZ], [fx, L.railY, L.bodyD * 0.5 - 0.01 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const flg = makeMesh(`bar_rail_flange_${idx}`, flangeGeo, matBrass);
        flg.position.set(fx, 0, L.railZ);
        animGroup.add(flg);
    }
    flangeGeo.dispose();
    endCapGeo.dispose();

    // 5. Bullnose Mahogany Countertop & Padded Leather Armrest Bolster
    const topZ = L.topOverhangFront * 0.5;
    const countertop = markNamedPart(makeMesh('bar_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.topThick, L.barD, 0.022 * S, 2, L.smoothness)), matWoodDark));
    countertop.position.set(0, L.barH - L.topThick * 0.5, topZ);
    animGroup.add(countertop);

    const corbelY = L.barH - L.topThick - 0.045 * S;
    for (const [idx, cx] of [-L.bodyW * 0.42, 0, L.bodyW * 0.42].entries()) {
        const corbel = makeMesh(`bar_front_corbel_${idx}`, makeRoundedBox(0.055 * S, 0.095 * S, 0.11 * S, 0.012 * S, 2, 2.4), matWoodDark);
        corbel.position.set(cx, corbelY, L.bodyD * 0.5 + 0.045 * S);
        animGroup.add(corbel);
    }

    const bolsterZ = topZ + L.barD * 0.5 - 0.018 * S;
    const bolster = markNamedPart(makeMesh('bar_leather_armrest', makeRoundedBox(L.barW - 0.06 * S, 0.054 * S, 0.068 * S, 0.024 * S, 3, 2.2), matLeather));
    bolster.position.set(0, L.barH - 0.010 * S, bolsterZ);
    animGroup.add(bolster);

    for (const sx of [-1, 1]) {
        const cornerCap = makeMesh(`bar_corner_brass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.062 * S, 0.072 * S, 0.014 * S, 2, 2.4), matBrass);
        cornerCap.position.set(sx * (L.barW * 0.5 - 0.016 * S), L.barH - 0.016 * S, bolsterZ - 0.004 * S);
        animGroup.add(cornerCap);
    }

    // 6. Rear Service Doors (-Z Face, Outward Swing toward -Z) & Sliding Utensil Drawer
    const doorBaseY = L.plinthH + 0.02 * S;
    const doorCenterY = doorBaseY + L.doorH * 0.5;
    const doorHingeZ = -L.bodyD * 0.5 - 0.008 * S;
    const doorHingeX = L.doorW + 0.012 * S;
    const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.045 * S, 8);

    // door_l_pivot at +X swings OUTWARD toward -Z via +Y rotation
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, doorHingeZ], {
        role: 'cabinet_door_l', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * (Math.PI * 0.52), 0] });
    const doorLPanel = markNamedPart(makeMesh('bar_rear_door_l', makeRecessedPanel(L.doorW - 0.012 * S, L.doorH - 0.014 * S, L.doorThick, 0.036 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWoodDark));
    doorLPanel.position.set(-L.doorW * 0.5, 0, -L.doorThick * 0.5);
    const doorLPull = makeMesh('bar_rear_door_l_pull', makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorLPull.position.set(-L.doorW + 0.048 * S, 0.06 * S, -L.doorThick - 0.010 * S);
    doorLOff.add(doorLPanel, doorLPull);

    // door_r_pivot at -X swings OUTWARD toward -Z via -Y rotation
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorCenterY, doorHingeZ], {
        role: 'cabinet_door_r', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * (Math.PI * 0.52), 0] });
    const doorRPanel = markNamedPart(makeMesh('bar_rear_door_r', makeRecessedPanel(L.doorW - 0.012 * S, L.doorH - 0.014 * S, L.doorThick, 0.036 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWoodDark));
    doorRPanel.position.set(L.doorW * 0.5, 0, -L.doorThick * 0.5);
    const doorRPull = makeMesh('bar_rear_door_r_pull', makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorRPull.position.set(L.doorW - 0.048 * S, 0.06 * S, -L.doorThick - 0.010 * S);
    doorROff.add(doorRPanel, doorRPull);

    for (const sx of [-1, 1]) {
        for (const sy of [-0.18 * S, 0.18 * S]) {
            const hng = makeMesh(`bar_hinge_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass, false);
            hng.position.set(sx * doorHingeX, doorCenterY + sy, doorHingeZ - 0.006 * S);
            animGroup.add(hng);
        }
    }
    hingeBarrelGeo.dispose();

    // Sliding Rear Utensil / Cash Drawer (-Z Prismatic Slide)
    const drawerY = L.plinthH + L.doorH + 0.115 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerY, -L.bodyD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bar_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('bar_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWoodDark);
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('bar_drawer_pull', makeRoundedBox(0.11 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Interior Shelf Bottles & Rear Speed Rail (-Z Bartender Polish)
    const bottleGeoA = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.15 * S], [0.015 * S, 0.21 * S], [0.015 * S, 0.27 * S], [0.019 * S, 0.28 * S], [0, 0.28 * S]], 10);
    const bottleGeoB = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.12 * S], [0.016 * S, 0.18 * S], [0.016 * S, 0.23 * S], [0.020 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const bottleMats = [matBottleGreen, matAmberAle, matBottleRuby, matBottleGreen];
    for (let i = 0; i < 4; i++) {
        const bx = (-0.28 + i * 0.18) * S;
        const bMesh = makeMesh(`bar_shelf_bottle_${i}`, i % 2 === 0 ? bottleGeoA : bottleGeoB, bottleMats[i]);
        bMesh.position.set(bx, L.plinthH + 0.354 * S, -0.05 * S + (rand() - 0.5) * 0.04 * S);
        bMesh.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bMesh);
    }

    const speedRailX = -L.bodyW * 0.34;
    const speedRailW = Math.min(0.42 * S, L.bodyW * 0.24);
    const speedRail = makeMesh('bar_rear_speed_rail', makeRecessedPanel(speedRailW, 0.11 * S, 0.10 * S, 0.012 * S, 0.088 * S, 0.004 * S, { upAxis: '+y' }), matSteel);
    speedRail.position.set(speedRailX, drawerY - 0.01 * S, -L.bodyD * 0.5 - 0.048 * S);
    animGroup.add(speedRail);
    for (let i = 0; i < 2; i++) {
        const rb = makeMesh(`bar_speed_bottle_${i}`, bottleGeoB, i === 0 ? matAmberAle : matBottleRuby);
        rb.position.set(speedRailX + (i === 0 ? -0.06 : 0.06) * S, drawerY - 0.05 * S, -L.bodyD * 0.5 - 0.048 * S);
        animGroup.add(rb);
    }
    bottleGeoA.dispose();
    bottleGeoB.dispose();

    // 7. Hero Top Props: Optional Triple-Faucet Brass Beer Tap Tower + Drip Tray + Frothy Pint Mugs
    if (hasTapTower) {
        const towerGroup = makeGroup('bar_tap_tower_group');
        const towerX = L.barW * 0.14;
        const towerZ = 0.02 * S;
        const trayW = 0.44 * S;
        const trayD = 0.18 * S;

        const dripTray = markNamedPart(makeMesh('bar_drip_tray', makeRecessedPanel(trayW, 0.028 * S, trayD, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matSteel));
        dripTray.position.set(towerX, L.barH + 0.012 * S, towerZ - 0.06 * S);
        towerGroup.add(dripTray);

        for (let g = 0; g < 5; g++) {
            const gz = towerZ - 0.06 * S + (-0.052 + g * 0.026) * S;
            const slat = makeMesh(`bar_drip_grate_${g}`, makeRoundedBox(trayW - 0.044 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5), matSteel, false);
            slat.position.set(towerX, L.barH + 0.020 * S, gz);
            towerGroup.add(slat);
        }

        const pedGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.052 * S, 0.026 * S], [0.036 * S, 0.045 * S],
            [0.030 * S, 0.22 * S], [0.038 * S, 0.30 * S], [0.032 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const ped = makeMesh(`bar_tap_column_${sx > 0 ? 'l' : 'r'}`, pedGeo, matBrass);
            ped.position.set(towerX + sx * 0.14 * S, L.barH - 0.006 * S, towerZ + 0.06 * S);
            towerGroup.add(ped);
        }
        pedGeo.dispose();

        const manifold = markNamedPart(makeMesh('bar_tap_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.072 * S, 0.076 * S, 0.024 * S, 2, 2.4)), matBrass));
        manifold.position.set(towerX, L.barH + 0.34 * S, towerZ + 0.06 * S);
        towerGroup.add(manifold);

        const faucetBodyGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.058 * S], [0.011 * S, 0.072 * S], [0, 0.072 * S]], 10);
        const spoutGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.012 * S, 0.045 * S], [0, 0.045 * S]], 8);
        const handleGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.010 * S, 0.04 * S], [0.020 * S, 0.10 * S],
            [0.022 * S, 0.145 * S], [0.014 * S, 0.165 * S], [0, 0.165 * S]
        ], 10);
        const rMedallion = 0.032 * S;
        const medallionGeo = new THREE.CylinderGeometry(rMedallion, rMedallion, 0.014 * S, 16);
        medallionGeo.rotateX(Math.PI * 0.5);

        for (const [idx, dx] of [-0.11 * S, 0, 0.11 * S].entries()) {
            const fx = towerX + dx;
            const fy = L.barH + 0.34 * S;
            const fz = towerZ + 0.022 * S;
            const fBody = makeMesh(`bar_tap_faucet_${idx}`, faucetBodyGeo, matBrass);
            fBody.position.set(fx, fy, fz);
            fBody.rotation.x = -Math.PI * 0.5;
            const spout = makeMesh(`bar_tap_spout_${idx}`, spoutGeo, matSteel);
            spout.position.set(fx, fy - 0.045 * S, fz - 0.052 * S);
            towerGroup.add(fBody, spout);

            if (idx === 1) {
                const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', towerGroup, [fx, fy + 0.028 * S, fz - 0.032 * S], {
                    role: 'tap_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-40, 10] }, defaultOpenRatio: openAmount
                }));
                const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.55, 0, 0] });
                const hMesh = makeMesh('bar_tap_handle_center', handleGeo, matWoodDark);
                leverOff.add(hMesh);
            } else {
                const hMesh = makeMesh(`bar_tap_handle_${idx}`, handleGeo, matWoodDark);
                hMesh.position.set(fx, fy + 0.028 * S, fz - 0.032 * S);
                hMesh.rotation.x = -0.08;
                towerGroup.add(hMesh);
            }

            const badge = makeMesh(`bar_tap_medallion_${idx}`, medallionGeo, matBrass);
            badge.position.set(fx, fy + 0.002 * S, towerZ + 0.104 * S);
            towerGroup.add(badge);
            mountSurfaceDecal(`bar_tap_badge_face_${idx}`, badge, matTapBadge, [rMedallion * 1.76, rMedallion * 1.76], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045
            });
        }
        faucetBodyGeo.dispose();
        spoutGeo.dispose();
        handleGeo.dispose();
        medallionGeo.dispose();

        // Two Frothy Amber Beer Pint Mugs on Coasters
        const mugGlassGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.135 * S], [0.040 * S, 0.135 * S], [0.034 * S, 0.015 * S], [0, 0.015 * S]], 12);
        const mugAleGeo = makeLatheProfile([[0, 0.016 * S], [0.033 * S, 0.016 * S], [0.038 * S, 0.112 * S], [0, 0.112 * S]], 12);
        const mugFoamGeo = makeLatheProfile([[0, 0.108 * S], [0.042 * S, 0.112 * S], [0.045 * S, 0.138 * S], [0.032 * S, 0.154 * S], [0, 0.158 * S]], 12);
        const coasterGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.008 * S, 12);
        const mugHandleGeo = makeTaperedTube([[0.038 * S, 0.105 * S, 0], [0.068 * S, 0.095 * S, 0], [0.066 * S, 0.045 * S, 0], [0.035 * S, 0.035 * S, 0]], 0.008 * S, 10, 8);

        for (const [mIdx, mx] of [-L.barW * 0.14, -L.barW * 0.05].entries()) {
            const mz = 0.10 * S + (mIdx === 0 ? 0.02 : -0.03) * S;
            const mugGrp = makeGroup(`bar_pint_mug_${mIdx}`);
            mugGrp.position.set(mx, L.barH + 0.006 * S, mz);
            mugGrp.rotation.y = mIdx === 0 ? 0.45 : -0.85;
            const coaster = makeMesh(`bar_coaster_${mIdx}`, coasterGeo, matWood);
            const ale = makeMesh(`bar_mug_ale_${mIdx}`, mugAleGeo, matAmberAle);
            const foam = makeMesh(`bar_mug_foam_${mIdx}`, mugFoamGeo, matFoam);
            const glass = makeMesh(`bar_mug_glass_${mIdx}`, mugGlassGeo, matGlass, false);
            const mHandle = makeMesh(`bar_mug_handle_${mIdx}`, mugHandleGeo, matGlass, false);
            mugGrp.add(coaster, ale, foam, glass, mHandle);
            towerGroup.add(mugGrp);
        }
        mugGlassGeo.dispose();
        mugAleGeo.dispose();
        mugFoamGeo.dispose();
        coasterGeo.dispose();
        mugHandleGeo.dispose();

        animGroup.add(towerGroup);
        addAutoCollider(towerGroup, { name: 'col_bar_tap_tower', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 8. Hero Asymmetry Counter Props (Always Present): Brass Tavern Banker Lamp + Napkin Caddy
    const lampX = -L.barW * 0.36;
    const lampZ = 0.06 * S;
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.066 * S, 0.022 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const lampBase = makeMesh('bar_lamp_base', lampBaseGeo, matBrass);
    lampBase.position.set(lampX, L.barH - 0.004 * S, lampZ);
    const lampShadeGeo = makeLatheProfile([[0, 0.10 * S], [0.038 * S, 0.095 * S], [0.108 * S, 0.010 * S], [0.100 * S, 0], [0.032 * S, 0.086 * S], [0, 0.088 * S]], 14);
    const lampShade = markNamedPart(makeMesh('bar_lamp_shade', lampShadeGeo, matShade));
    lampShade.position.set(lampX, L.barH + 0.27 * S, lampZ);
    const lampBulb = makeMesh('bar_lamp_bulb', new THREE.SphereGeometry(0.030 * S, 8, 6), matGlow, false);
    lampBulb.position.set(lampX, L.barH + 0.30 * S, lampZ);
    animGroup.add(lampBase, lampShade, lampBulb);
    makeStrutBetween('bar_lamp_stem', [lampX, L.barH + 0.03 * S, lampZ], [lampX, L.barH + 0.35 * S, lampZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
    lampBaseGeo.dispose();
    lampShadeGeo.dispose();

    // Wooden Napkin / Coaster Caddy on Right End (+X)
    const caddyX = L.barW * 0.38;
    const caddyZ = 0.05 * S;
    const caddy = makeMesh('bar_napkin_caddy', makeRecessedPanel(0.14 * S, 0.095 * S, 0.11 * S, 0.014 * S, 0.075 * S, 0.005 * S, { upAxis: '+y' }), matWood);
    caddy.position.set(caddyX, L.barH + 0.044 * S, caddyZ);
    caddy.rotation.y = -0.18;
    const napkins = makeMesh('bar_napkin_stack', makeRoundedBox(0.105 * S, 0.082 * S, 0.052 * S, 0.006 * S, 1, 2.5), matFoam);
    napkins.position.set(caddyX, L.barH + 0.056 * S, caddyZ);
    napkins.rotation.y = -0.18;
    animGroup.add(caddy, napkins);

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.barH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.barW * 0.22, L.barH, 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.barH, 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', animGroup, [L.barW * 0.26, L.barH, 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [-L.barW * 0.24, L.barH, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, rearCavity, countertop], { name: 'col_bar_counter_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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