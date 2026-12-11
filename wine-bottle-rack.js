// Asset: wine_bottle_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted scalloped bottle cradles, turned wood legs, sliding tasting drawer & stemware rack

export const meta = {
    id: 'wine_bottle_rack',
    name: 'Artisan Wine Bottle Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement', 'display_rack'],
    sceneTags: ['wine_rack', 'furniture', 'interior', 'kitchen', 'cellar', 'wood', 'bottles', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'mahogany_iron', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasStemwareHanger: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Cellar Rack', values: { colorway: 'walnut_brass', accentColor: '', rackTiers: 4, hasStemwareHanger: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak 3-Tier', values: { colorway: 'nordic_oak', accentColor: '', rackTiers: 3, hasStemwareHanger: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 5-Tier Open', values: { colorway: 'mahogany_iron', accentColor: '', rackTiers: 5, hasStemwareHanger: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Tasting Glow', values: { colorway: 'mahogany_iron', accentColor: '#FF9E2C', rackTiers: 4, hasStemwareHanger: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Nordic Open Rack', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', rackTiers: 5, hasStemwareHanger: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['oak_bar_stool', 'brass_wine_decanter', 'cellar_tasting_table', 'hanging_stemware_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'mahogany_iron', 'nordic_oak'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackTiers = clampInt(options.rackTiers, 3, 5, 4);
    const hasStemwareHanger = options.hasStemwareHanger !== undefined ? Boolean(options.hasStemwareHanger) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackTiers, hasStemwareHanger, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', darkWood: '#5A361C', hardware: '#D4A24C', iron: '#353B44', foil: '#8F2434', labelBg: '#F4E8D1', glow: '#FF9E2C' },
        mahogany_iron: { wood: '#662E24', darkWood: '#471E17', hardware: '#C89B4B', iron: '#2A2E36', foil: '#A62B38', labelBg: '#EFE0C4', glow: '#FF8C32' },
        nordic_oak: { wood: '#C8A372', darkWood: '#9B7648', hardware: '#B8C4D0', iron: '#434A56', foil: '#2F6FD6', labelBg: '#FAF5EB', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bottleCols = 4;
    const legH = 0.135 * S;
    const plinthH = 0.036 * S;
    const drawerBayH = 0.175 * S;
    const tierStepY = 0.162 * S;
    const stemZoneH = hasStemwareHanger ? 0.235 * S : 0.055 * S;
    const topThick = 0.048 * S;
    const rackW = 0.78 * S;
    const rackD = 0.40 * S;
    const postW = 0.044 * S;
    const cabinetTopY = legH + plinthH + drawerBayH;
    const tiersTotalH = rackTiers * tierStepY;
    const undersideTopY = cabinetTopY + tiersTotalH + stemZoneH;
    const rackH = undersideTopY + topThick;

    const L = strictLayout({
        S,
        rackTiers,
        bottleCols,
        rackW,
        rackD,
        rackH,
        postW,
        legH,
        plinthH,
        drawerBayH,
        cabinetTopY,
        tierStepY,
        tiersTotalH,
        stemZoneH,
        undersideTopY,
        topThick,
        innerW: rackW - postW * 2 - 0.016 * S,
        drawerW: rackW - postW * 2 - 0.048 * S,
        drawerH: drawerBayH - 0.032 * S,
        drawerD: rackD - 0.075 * S,
        drawerStroke: 0.24 * S,
        rBottle: 0.041 * S,
        rNeck: 0.0155 * S,
        bottleLen: 0.305 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matEmerald = makeMat('mat_bottle_emerald', 'primary_surface', { color: '#1E4D36', roughness: 0.12, metalness: 0.12 });
    const matAmber = makeMat('mat_bottle_amber', 'primary_surface', { color: '#613919', roughness: 0.14, metalness: 0.10 });
    const matFoil = makeMat('mat_bottle_foil', 'cloth_accent', { color: pal.foil, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82 });
    const matCork = makeMat('mat_wine_cork', 'wood_natural', { color: '#C59C68', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matLabelPaper = makeMat('mat_bottle_label', 'decal_ui', { color: pal.labelBg, roughness: 0.82, metalness: 0.0 });
    const matWineLiquid = makeMat('mat_wine_liquid', 'primary_surface', { color: '#5E0E20', roughness: 0.10, metalness: 0.08 });
    const matCrystal = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_cellar_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_cellar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND CRU', w * 0.5, h * 0.40, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('CELLAR · EST. 1988', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_bottle_foil) matByName.mat_bottle_foil.color.set(p.foil);
        if (matByName.mat_bottle_label) matByName.mat_bottle_label.color.set(p.labelBg);
        if (matByName.mat_cellar_led) {
            matByName.mat_cellar_led.color.set(g);
            setDayEmissive(matByName.mat_cellar_led, g, 0.18);
            setNightEmissive(matByName.mat_cellar_led, g, 1.65);
        }
    });

    // 1. Turned Legs, Brass Ferrules & Lower Plinth Base
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0],
        [0.020 * S, 0.035 * S],
        [0.018 * S, 0.065 * S],
        [0.026 * S, 0.105 * S],
        [0.028 * S, L.legH + 0.018 * S],
        [0, L.legH + 0.018 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.022 * S, 0.040 * S],
        [0, 0.040 * S]
    ], 10);
    const legOffX = L.rackW * 0.5 - 0.055 * S;
    const legOffZ = L.rackD * 0.5 - 0.055 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matHardware);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.plinthH, L.rackD, 0.010 * S, 2, smooth)), matDarkWood));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Lower Drawer Cabinet Housing (Recessed +Z Cavity & Detailed -Z Rear Panel)
    const bayCenterY = L.legH + L.plinthH + L.drawerBayH * 0.5;
    const drawerShell = markNamedPart(makeMesh('rack_drawer_housing', makeRecessedPanel(
        L.rackW - 0.024 * S, L.drawerBayH, L.rackD - 0.024 * S,
        0.022 * S, L.rackD - 0.064 * S, 0.006 * S, { upAxis: '+z' }
    ), matWood));
    drawerShell.position.set(0, bayCenterY, 0);
    animGroup.add(drawerShell);

    const rearWainscot = markNamedPart(makeMesh('rack_rear_wainscot', makeRecessedPanel(
        L.rackW - 0.06 * S, L.drawerBayH - 0.022 * S, 0.020 * S,
        0.022 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
    ), matDarkWood));
    rearWainscot.position.set(0, bayCenterY, -L.rackD * 0.5 + 0.004 * S);
    animGroup.add(rearWainscot);

    const deckMid = markNamedPart(makeMesh('rack_mid_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.008 * S, 0.028 * S, L.rackD + 0.008 * S, 0.008 * S, 2, smooth)), matDarkWood));
    deckMid.position.set(0, L.cabinetTopY, 0);
    animGroup.add(deckMid);

    // 3. Sliding Tasting Drawer (Prismatic Slide via OffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tasting_pivot', animGroup, [0, bayCenterY, L.rackD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('tasting_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD,
        0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }
    ), matDarkWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh('tasting_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, smooth)), matWood));
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh('tasting_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matHardware);
    drawerPull.position.set(0, -0.006 * S, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`drawer_pull_stud_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matIron);
        bolt.position.set(sx * 0.042 * S, -0.006 * S, 0.022 * S);
        drawerOff.add(bolt);
    }

    // Drawer Interior Props: T-Handle Corkscrew & Cork Coasters
    const drawerFloorY = -L.drawerH * 0.38;
    const csHandle = makeMesh('drawer_corkscrew_handle', makeRoundedBox(0.095 * S, 0.020 * S, 0.020 * S, 0.008 * S, 2, 2.4), matDarkWood);
    csHandle.position.set(-0.12 * S, drawerFloorY + 0.012 * S, -L.drawerD * 0.42);
    csHandle.rotation.y = 0.22;
    const csShaft = makeMesh('drawer_corkscrew_shaft', makeRoundedBox(0.010 * S, 0.010 * S, 0.088 * S, 0.004 * S, 1, 2.6), matHardware);
    csShaft.position.set(-0.11 * S, drawerFloorY + 0.012 * S, -L.drawerD * 0.42 - 0.048 * S);
    csShaft.rotation.y = 0.22;
    drawerOff.add(csHandle, csShaft);

    const coasterGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.009 * S], [0.040 * S, 0.011 * S], [0, 0.011 * S]], 12);
    for (let c = 0; c < 3; c++) {
        const coaster = makeMesh(`drawer_coaster_${c + 1}`, coasterGeo, matCork);
        coaster.position.set(0.11 * S + (c === 2 ? 0.014 * S : 0), drawerFloorY + c * 0.011 * S, -L.drawerD * 0.48 + (c === 1 ? 0.008 * S : 0));
        drawerOff.add(coaster);
    }
    coasterGeo.dispose();

    // 4. Four Corner Uprights, Side Forged Iron X-Braces & Rear Slats
    const postH = L.undersideTopY - L.cabinetTopY + 0.024 * S;
    const postCenterY = L.cabinetTopY + postH * 0.5 - 0.008 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.009 * S, 2, smooth));
    const postX = L.rackW * 0.5 - L.postW * 0.5 - 0.012 * S;
    const postZ = L.rackD * 0.5 - L.postW * 0.5 - 0.012 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
            post.position.set(sx * postX, postCenterY, sz * postZ);
            animGroup.add(post);
        }
        // Forged iron side X-bracing (offset in X by 0.008*S so crossing struts never Z-fight)
        const bx = sx * postX;
        const braceBotY = L.cabinetTopY + 0.04 * S;
        const braceTopY = L.undersideTopY - 0.04 * S;
        makeStrutBetween(`rack_side_brace_a_${sx > 0 ? 'l' : 'r'}`, [bx, braceBotY, -postZ], [bx, braceTopY, postZ], 0.0085 * S, matIron, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`rack_side_brace_b_${sx > 0 ? 'l' : 'r'}`, [bx - sx * 0.010 * S, braceBotY, postZ], [bx - sx * 0.010 * S, braceTopY, -postZ], 0.0085 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    }
    postGeo.dispose();

    // Rear Spine & Horizontal Back Guards (4-view polish for BACK 3/4)
    const rearSpine = markNamedPart(makeMesh('rack_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, postH - 0.016 * S, 0.018 * S, 0.005 * S, 1, smooth)), matDarkWood));
    rearSpine.position.set(0, postCenterY, -postZ - 0.006 * S);
    animGroup.add(rearSpine);

    // 5. Scalloped Bottle Cradle Tiers & Populated Vintage Wine Bottles
    const colSpan = L.innerW - 0.06 * S;
    const colPitch = colSpan / L.bottleCols;
    const colCenters = [];
    for (let c = 0; c < L.bottleCols; c++) {
        colCenters.push(-colSpan * 0.5 + colPitch * (c + 0.5));
    }

    // Build sculpted scalloped cradle bar profile via makeBeveledExtrude
    const barHalfW = (L.rackW - L.postW * 1.4) * 0.5;
    const barH = 0.052 * S;
    const notchR = L.rBottle + 0.005 * S;
    const cradlePts = [[-barHalfW, 0], [barHalfW, 0], [barHalfW, barH]];
    for (let c = L.bottleCols - 1; c >= 0; c--) {
        const cx = colCenters[c];
        cradlePts.push([cx + notchR, barH]);
        const steps = 6;
        for (let k = 1; k < steps; k++) {
            const ang = (k / steps) * Math.PI;
            cradlePts.push([cx + Math.cos(ang) * notchR, barH - Math.sin(ang) * (notchR * 0.62)]);
        }
        cradlePts.push([cx - notchR, barH]);
    }
    cradlePts.push([-barHalfW, barH]);

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));

    // Watertight Wine Bottle Geometry (along +Y, rotated +90 deg X so neck points +Z)
    const rB = L.rBottle;
    const rN = L.rNeck;
    const bLen = L.bottleLen;
    const bottleGeo = makeLatheProfile([
        [0, 0],
        [rB * 0.92, 0],
        [rB, 0.012 * S],
        [rB, bLen * 0.56],
        [rB * 0.92, bLen * 0.65],
        [rB * 0.56, bLen * 0.74],
        [rN, bLen * 0.80],
        [rN, bLen * 0.96],
        [rN * 1.16, bLen * 0.97],
        [rN * 1.16, bLen],
        [0, bLen]
    ], 12);

    const foilGeo = makeLatheProfile([
        [0, bLen * 0.84],
        [rN * 1.08, bLen * 0.84],
        [rN * 1.12, bLen * 0.965],
        [rN * 1.22, bLen * 0.975],
        [rN * 1.22, bLen * 1.004],
        [0, bLen * 1.004]
    ], 10);

    const labelBandGeo = makeLatheProfile([
        [rB * 1.018, bLen * 0.16],
        [rB * 1.018, bLen * 0.46]
    ], 12);

    const frontRailZ = postZ - 0.028 * S;
    const rearRailZ = -postZ + 0.042 * S;
    let bottleIdx = 0;

    for (let t = 0; t < L.rackTiers; t++) {
        const tierBaseY = L.cabinetTopY + 0.036 * S + t * L.tierStepY;
        const frontCradle = markNamedPart(makeMesh(`rack_cradle_front_t${t + 1}`, cradleGeo, matWood));
        frontCradle.position.set(0, tierBaseY, frontRailZ);
        const rearCradle = makeMesh(`rack_cradle_rear_t${t + 1}`, cradleGeo, matDarkWood);
        rearCradle.position.set(0, tierBaseY + 0.008 * S, rearRailZ);
        animGroup.add(frontCradle, rearCradle);

        // Rear brass guard rod behind each tier
        makeStrutBetween(`rack_rear_guard_t${t + 1}`, [-postX, tierBaseY + 0.032 * S, -postZ], [postX, tierBaseY + 0.032 * S, -postZ], 0.006 * S, matHardware, { parent: animGroup, embed: 0.012 * S });

        for (let c = 0; c < L.bottleCols; c++) {
            // Leave a couple intentional empty slots on top/mid tiers so scalloped woodwork shines
            if ((t === L.rackTiers - 1 && c === 1) || (t === 1 && c === 3)) continue;
            bottleIdx++;
            const bx = colCenters[c];
            const bY = tierBaseY + barH + rB * 0.46;
            const bZ = -L.bottleLen * 0.46;
            const isAmber = (t + c) % 3 === 1;
            const bMat = isAmber ? matAmber : matEmerald;

            const bottleGrp = new THREE.Group();
            bottleGrp.name = `wine_bottle_t${t + 1}_c${c + 1}`;
            bottleGrp.position.set(bx, bY, bZ);
            bottleGrp.rotation.set(Math.PI * 0.5 - 0.025, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.25);

            const bodyMesh = makeMesh(`wine_bottle_body_${bottleIdx}`, bottleGeo, bMat);
            const foilMesh = makeMesh(`wine_bottle_foil_${bottleIdx}`, foilGeo, matFoil);
            const labelMesh = makeMesh(`wine_bottle_label_${bottleIdx}`, labelBandGeo, matLabelPaper);
            bottleGrp.add(bodyMesh, foilMesh, labelMesh);
            animGroup.add(bottleGrp);
        }
    }
    cradleGeo.dispose();

    // 6. Thick Tabletop, Brass Gallery Rail, Front Vintage Plaque & Localized Cellar LED
    const tabletop = markNamedPart(makeMesh('rack_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.topThick, L.rackD + 0.036 * S, 0.014 * S, 2, smooth)), matWood));
    tabletop.position.set(0, L.rackH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    // Front brass plaque cleanly mounted via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = markNamedPart(makeMesh('rack_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matHardware));
    mountOnBounds(plaqueFrame, tabletop, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_brand_plaque_decal', plaqueFrame, plaqueDecalMat, [0.16 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.004 });

    // Localized Under-Top Warm Cellar LED Strip (<= 10% accent budget)
    const ledHousing = makeMesh('rack_led_channel', makeRoundedBox(L.innerW * 0.86, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matIron);
    ledHousing.position.set(0, L.undersideTopY - 0.005 * S, frontRailZ + 0.014 * S);
    const ledStrip = markNamedPart(makeMesh('rack_led_strip', makeRoundedBox(L.innerW * 0.80, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5), matLed, false));
    ledStrip.position.set(0, L.undersideTopY - 0.010 * S, frontRailZ + 0.014 * S);
    animGroup.add(ledHousing, ledStrip);

    // 3-Sided Brass Gallery Rail on Tabletop
    const railH = 0.068 * S;
    const galX = L.rackW * 0.5 - 0.020 * S;
    const galZ = L.rackD * 0.5 - 0.020 * S;
    const galPostPts = [
        [-galX, galZ], [-galX, -galZ], [0, -galZ], [galX, -galZ], [galX, galZ]
    ];
    for (let i = 0; i < galPostPts.length; i++) {
        const [gx, gz] = galPostPts[i];
        makeStrutBetween(`gallery_post_${i + 1}`, [gx, L.rackH - 0.008 * S, gz], [gx, L.rackH + railH, gz], 0.007 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
        const finial = makeMesh(`gallery_finial_${i + 1}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matHardware);
        finial.position.set(gx, L.rackH + railH + 0.005 * S, gz);
        animGroup.add(finial);
    }
    makeStrutBetween('gallery_rail_l', [-galX, L.rackH + railH * 0.72, galZ], [-galX, L.rackH + railH * 0.72, -galZ], 0.006 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('gallery_rail_r', [galX, L.rackH + railH * 0.72, galZ], [galX, L.rackH + railH * 0.72, -galZ], 0.006 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('gallery_rail_back', [-galX, L.rackH + railH * 0.72, -galZ], [galX, L.rackH + railH * 0.72, -galZ], 0.006 * S, matHardware, { parent: animGroup, embed: 0.008 * S });

    // 7. Stemware Hanger Rails, Suspended Crystal Wine Glasses & Tabletop Decanter (structure knob)
    if (hasStemwareHanger) {
        const stemCols = 3;
        const stemSpan = L.innerW * 0.74;
        const railGeo = makeRoundedBox(0.016 * S, 0.010 * S, L.rackD * 0.74, 0.003 * S, 1, 2.5);
        const glassGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.030 * S, 0.006 * S],
            [0.005 * S, 0.012 * S],
            [0.0045 * S, 0.088 * S],
            [0.014 * S, 0.098 * S],
            [0.036 * S, 0.132 * S],
            [0.032 * S, 0.178 * S],
            [0.029 * S, 0.178 * S],
            [0.032 * S, 0.132 * S],
            [0.010 * S, 0.102 * S],
            [0, 0.098 * S]
        ], 12);

        for (let i = 0; i < stemCols; i++) {
            const sx = -stemSpan * 0.5 + (stemSpan / (stemCols - 1)) * i;
            for (const side of [-1, 1]) {
                const rail = makeMesh(`stemware_rail_${i + 1}_${side > 0 ? 'l' : 'r'}`, railGeo, matHardware);
                rail.position.set(sx + side * 0.024 * S, L.undersideTopY - 0.016 * S, -0.01 * S);
                animGroup.add(rail);
            }
            // Hang 2 crystal glasses front-to-back per track
            for (let g = 0; g < 2; g++) {
                const gz = g === 0 ? 0.068 * S : -0.068 * S;
                const glass = markNamedPart(makeMesh(`hanging_wine_glass_${i + 1}_${g + 1}`, glassGeo, matCrystal, false));
                glass.position.set(sx, L.undersideTopY - 0.018 * S, gz);
                glass.rotation.x = Math.PI;
                animGroup.add(glass);
            }
        }
        railGeo.dispose();
        glassGeo.dispose();

        // Tabletop Serving Tray, Hero Standing Bottle & Crystal Decanter with Ruby Wine
        const trayMesh = markNamedPart(makeMesh('tabletop_serving_tray', makeRecessedPanel(0.32 * S, 0.024 * S, 0.22 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matDarkWood));
        trayMesh.position.set(-0.14 * S, L.rackH + 0.012 * S, 0.01 * S);
        animGroup.add(trayMesh);

        const decanterGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.074 * S, 0.032 * S],
            [0.056 * S, 0.088 * S],
            [0.020 * S, 0.142 * S],
            [0.018 * S, 0.205 * S],
            [0.026 * S, 0.222 * S],
            [0.022 * S, 0.222 * S],
            [0.014 * S, 0.202 * S],
            [0.016 * S, 0.140 * S],
            [0.050 * S, 0.085 * S],
            [0.066 * S, 0.032 * S],
            [0, 0.010 * S]
        ], 14);
        const wineFillGeo = makeLatheProfile([
            [0, 0.012 * S],
            [0.064 * S, 0.012 * S],
            [0.069 * S, 0.034 * S],
            [0.058 * S, 0.068 * S],
            [0, 0.068 * S]
        ], 14);
        const decanter = markNamedPart(makeMesh('tabletop_wine_decanter', decanterGeo, matCrystal, false));
        decanter.position.set(-0.19 * S, L.rackH + 0.008 * S, 0.015 * S);
        const wineFill = makeMesh('tabletop_decanter_wine', wineFillGeo, matWineLiquid);
        wineFill.position.copy(decanter.position);
        animGroup.add(decanter, wineFill);
        decanterGeo.dispose();
        wineFillGeo.dispose();

        // Standing Hero Reserve Bottle beside decanter
        const heroBottle = makeMesh('tabletop_hero_bottle', bottleGeo, matEmerald);
        heroBottle.position.set(-0.04 * S, L.rackH + 0.008 * S, -0.02 * S);
        const heroFoil = makeMesh('tabletop_hero_foil', foilGeo, matFoil);
        heroFoil.position.copy(heroBottle.position);
        const heroLabel = makeMesh('tabletop_hero_label', labelBandGeo, matLabelPaper);
        heroLabel.position.copy(heroBottle.position);
        const heroCork = makeMesh('tabletop_hero_cork', makeLatheProfile([[0, 0], [L.rNeck * 0.85, 0], [L.rNeck * 0.92, 0.022 * S], [0, 0.022 * S]], 8), matCork);
        heroCork.position.set(-0.04 * S, L.rackH + 0.008 * S + L.bottleLen, -0.02 * S);
        animGroup.add(heroBottle, heroFoil, heroLabel, heroCork);
    }

    bottleGeo.dispose();
    foilGeo.dispose();
    labelBandGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0.16 * S, L.rackH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, drawerFloorY + 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [colCenters[1], L.cabinetTopY + 0.036 * S + (L.rackTiers - 1) * L.tierStepY + barH + L.rBottle * 0.5, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wine_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}