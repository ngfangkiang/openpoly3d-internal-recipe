// Asset: wooden_stretcher | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Field & Clinic Wooden Canvas Stretcher with Articulated Backrest, Sliding Supply Tray & Clip-On Brass Lantern

export const meta = {
    id: 'wooden_stretcher',
    name: 'Field Wooden Stretcher',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['patient_cot', 'reclining_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['stretcher', 'hospital', 'clinic', 'medical', 'wood', 'canvas', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'field_oak', options: ['field_oak', 'clinic_birch', 'rescue_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.85, max: 2.35, step: 0.10 },
        hasFieldKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Oak Stretcher', values: { colorway: 'field_oak', accentColor: '', widthSpan: 2.10, hasFieldKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Litter', values: { colorway: 'clinic_birch', accentColor: '', widthSpan: 1.85, hasFieldKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deployed Triage Cot', values: { colorway: 'rescue_walnut', accentColor: '', widthSpan: 2.35, hasFieldKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Triage Lantern', values: { colorway: 'field_oak', accentColor: '#FF9E2C', widthSpan: 2.10, hasFieldKit: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Elevated Birch Cot', values: { colorway: 'clinic_birch', accentColor: '#00E5FF', widthSpan: 2.20, hasFieldKit: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_supply_cart', 'folding_privacy_screen', 'field_first_aid_chest', 'clinic_examination_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['field_oak', 'clinic_birch', 'rescue_walnut'], 'field_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.85, 2.35, 2.10);
    const hasFieldKit = options.hasFieldKit !== undefined ? Boolean(options.hasFieldKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasFieldKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        field_oak: { wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#E5D8BE', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', blanket: '#3B6E5C', emblem: '#C93B4B', glow: '#FF9E2C' },
        clinic_birch: { wood: '#D6B68A', woodDark: '#A88255', canvas: '#EFECE4', leather: '#7B4E2D', iron: '#525964', brass: '#C7A96B', blanket: '#2F6FD6', emblem: '#C93B4B', glow: '#00E5FF' },
        rescue_walnut: { wood: '#6F4829', woodDark: '#4B2F1A', canvas: '#D8C7A8', leather: '#472B18', iron: '#2E343E', brass: '#D9A74A', blanket: '#B8443C', emblem: '#A82634', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.field_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const poleLen = widthSpan * S;
    const bedLen = poleLen - 0.50 * S;
    const bedW = 0.64 * S;
    const poleZ = bedW * 0.5 - 0.026 * S;
    const bedY = 0.44 * S;
    const headLen = 0.46 * S;
    const headHingeX = -bedLen * 0.5 + headLen;

    const L = strictLayout({
        S,
        poleLen,
        bedLen,
        bedW,
        poleZ,
        bedY,
        rPole: 0.024 * S,
        rGrip: 0.020 * S,
        rLeg: 0.022 * S,
        legX: bedLen * 0.5 - 0.16 * S,
        headLen,
        headHingeX,
        drawerW: 0.46 * S,
        drawerH: 0.095 * S,
        drawerD: 0.42 * S,
        drawerY: bedY - 0.105 * S,
        drawerStroke: 0.28 * S,
        rLantern: 0.052 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_stretcher_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_stretcher_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matCanvas = makeMat('mat_stretcher_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_stretcher_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather' });
    const matIron = makeMat('mat_stretcher_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_stretcher_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBlanket = makeMat('mat_stretcher_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_stretcher_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_stretcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrossMat = makeCanvasDecal('decal_stretcher_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.emblem;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.emblem;
        ctx.fillRect(w * 0.41, h * 0.18, w * 0.18, h * 0.50);
        ctx.fillRect(w * 0.25, h * 0.34, w * 0.50, h * 0.18);
        ctx.fillStyle = '#3A3128';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FIELD MED-04', w * 0.5, h * 0.84, w - 72);
    }, { size: 512, roughness: 0.85, metalness: 0.0 });

    const decalPlaqueMat = makeCanvasDecal('decal_stretcher_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2E5C9';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TRIAGE KIT #04', w * 0.5, h * 0.62, w - 40);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.field_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stretcher_wood) matByName.mat_stretcher_wood.color.set(p.wood);
        if (matByName.mat_stretcher_wood_dark) matByName.mat_stretcher_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stretcher_canvas) matByName.mat_stretcher_canvas.color.set(p.canvas);
        if (matByName.mat_stretcher_leather) matByName.mat_stretcher_leather.color.set(p.leather);
        if (matByName.mat_stretcher_iron) matByName.mat_stretcher_iron.color.set(p.iron);
        if (matByName.mat_stretcher_brass) matByName.mat_stretcher_brass.color.set(p.brass);
        if (matByName.mat_stretcher_blanket) matByName.mat_stretcher_blanket.color.set(p.blanket);
        if (matByName.mat_stretcher_glow) {
            matByName.mat_stretcher_glow.color.set(g);
            setDayEmissive(matByName.mat_stretcher_glow, g, 0.22);
            setNightEmissive(matByName.mat_stretcher_glow, g, 1.55);
        }
    });

    // 1. Primary Side Carry Poles with Turned Ergonomic Handles & Leather Grip Wraps
    const halfPole = L.poleLen * 0.5;
    const gripStart = L.bedLen * 0.5 + 0.02 * S;
    const poleGeo = makeLatheProfile([
        [0, -halfPole],
        [L.rGrip * 0.72, -halfPole + 0.008 * S],
        [L.rGrip * 1.02, -halfPole + 0.032 * S],
        [L.rGrip * 0.88, -gripStart - 0.05 * S],
        [L.rPole * 1.12, -gripStart],
        [L.rPole, -gripStart + 0.025 * S],
        [L.rPole, gripStart - 0.025 * S],
        [L.rPole * 1.12, gripStart],
        [L.rGrip * 0.88, gripStart + 0.05 * S],
        [L.rGrip * 1.02, halfPole - 0.032 * S],
        [L.rGrip * 0.72, halfPole - 0.008 * S],
        [0, halfPole]
    ], 12);
    const gripWrapGeo = makeLatheProfile([
        [0, -0.075 * S],
        [L.rGrip * 1.08, -0.072 * S],
        [L.rGrip * 1.12, 0],
        [L.rGrip * 1.08, 0.072 * S],
        [0, 0.075 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const pz = sz * L.poleZ;
        const pole = markNamedPart(makeMesh(`stretcher_pole_${zTag}`, poleGeo, matWood));
        pole.rotation.z = -Math.PI * 0.5;
        pole.position.set(0, L.bedY, pz);
        animGroup.add(pole);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'foot' : 'head';
            const gx = sx * (halfPole - 0.115 * S);
            const gripWrap = makeMesh(`stretcher_grip_${zTag}_${xTag}`, gripWrapGeo, matLeather);
            gripWrap.rotation.z = -Math.PI * 0.5;
            gripWrap.position.set(gx, L.bedY, pz);
            const capRing = makeMesh(`stretcher_cap_${zTag}_${xTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rPole * 2.35, L.rPole * 2.35, 0.005 * S, 1, 2.5)), matBrass);
            capRing.position.set(sx * (gripStart - 0.005 * S), L.bedY, pz);
            animGroup.add(gripWrap, capRing);
        }
    }
    poleGeo.dispose();
    gripWrapGeo.dispose();

    // 2. Canvas Sling Bed, Side Hem Sleeves & Brass Grommet Studs
    const mainCanvasLen = L.bedLen - L.headLen + 0.03 * S;
    const mainCanvasX = L.headHingeX + mainCanvasLen * 0.5 - 0.015 * S;
    const canvasBed = markNamedPart(makeMesh('stretcher_canvas_bed', makeRoundedBox(mainCanvasLen, 0.026 * S, L.bedW - 0.05 * S, 0.010 * S, 2, 2.2), matCanvas));
    canvasBed.position.set(mainCanvasX, L.bedY + 0.002 * S, 0);
    animGroup.add(canvasBed);

    const underCanvasPanel = makeMesh('stretcher_canvas_under_head', makeRoundedBox(L.headLen + 0.02 * S, 0.016 * S, L.bedW - 0.06 * S, 0.006 * S, 1, 2.3), matCanvas);
    underCanvasPanel.position.set(-L.bedLen * 0.5 + L.headLen * 0.5, L.bedY - 0.006 * S, 0);
    animGroup.add(underCanvasPanel);

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const sleeve = makeMesh(`stretcher_canvas_sleeve_${zTag}`, makeRoundedBox(L.bedLen - 0.04 * S, L.rPole * 2.15, L.rPole * 2.18, 0.012 * S, 2, 2.4), matCanvas);
        sleeve.position.set(0, L.bedY, sz * L.poleZ);
        animGroup.add(sleeve);

        const grommetCount = 6;
        for (let i = 0; i < grommetCount; i++) {
            const gx = -L.bedLen * 0.42 + (i / (grommetCount - 1)) * (L.bedLen * 0.84);
            const grommet = makeMesh(`stretcher_grommet_${zTag}_${i}`, rivetGeo, matBrass, false);
            grommet.position.set(gx, L.bedY + L.rPole * 1.05, sz * (L.poleZ - 0.004 * S));
            animGroup.add(grommet);
        }
    }
    rivetGeo.dispose();

    mountSurfaceDecal('stretcher_bed_emblem_decal', canvasBed, decalCrossMat, [0.36 * S, 0.36 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], conformToSurface: 'auto'
    });

    // 3. Transverse Spreader Bars & Four Folding Wooden Legs with Iron Clevis Brackets & Braces
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.82, 0.006 * S],
        [L.rLeg * 0.88, 0.06 * S],
        [L.rLeg * 1.12, L.bedY - 0.025 * S],
        [0, L.bedY - 0.025 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.88, 0.004 * S],
        [L.rLeg * 0.94, 0.055 * S],
        [0, 0.055 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'foot' : 'head';
        const lx = sx * L.legX;

        const spreader = markNamedPart(makeMesh(`stretcher_spreader_${xTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, L.bedW - 0.06 * S, 0.007 * S, 2, 2.5)), matIron));
        spreader.position.set(lx, L.bedY - 0.038 * S, 0);
        animGroup.add(spreader);

        makeStrutBetween(`stretcher_leg_cross_${xTag}`, [lx, 0.14 * S, -L.poleZ], [lx, 0.14 * S, L.poleZ], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * L.poleZ;
            const leg = markNamedPart(makeMesh(`stretcher_leg_${xTag}_${zTag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`stretcher_ferrule_${xTag}_${zTag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const clevis = makeMesh(`stretcher_clevis_${xTag}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.058 * S, 0.062 * S, 0.008 * S, 1, 2.5)), matIron);
            clevis.position.set(lx, L.bedY - 0.022 * S, lz);
            animGroup.add(leg, fer, clevis);

            makeStrutBetween(
                `stretcher_leg_brace_${xTag}_${zTag}`,
                [lx, 0.16 * S, lz],
                [lx - sx * 0.19 * S, L.bedY - 0.015 * S, lz],
                0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S }
            );
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 4. Articulated Hinged Headrest / Backrest Frame (Zeroed Pivot + Offset Sink)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [L.headHingeX, L.bedY + 0.014 * S, 0], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [0, 0, -openAmount * 0.62] });

    const backPad = markNamedPart(makeMesh('stretcher_backrest_pad', makeRoundedBox(L.headLen - 0.04 * S, 0.024 * S, L.bedW - 0.10 * S, 0.009 * S, 2, 2.2), matCanvas));
    backPad.position.set(-L.headLen * 0.5, 0.012 * S, 0);
    const headRailTop = makeMesh('stretcher_backrest_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, L.bedW - 0.07 * S, 0.008 * S, 2, 2.4)), matWood);
    headRailTop.position.set(-L.headLen + 0.018 * S, 0.012 * S, 0);
    backrestOff.add(backPad, headRailTop);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const sideRail = makeMesh(`stretcher_backrest_rail_${zTag}`, makeRoundedBox(L.headLen, 0.026 * S, 0.028 * S, 0.007 * S, 1, 2.5), matWood);
        sideRail.position.set(-L.headLen * 0.5, 0.012 * S, sz * (L.poleZ - 0.045 * S));
        const hingeKnuckle = makeMesh(`stretcher_backrest_hinge_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.038 * S, 0.007 * S, 1, 2.5)), matBrass);
        hingeKnuckle.position.set(0, 0.006 * S, sz * (L.poleZ - 0.045 * S));
        backrestOff.add(sideRail, hingeKnuckle);
    }

    const pillow = markNamedPart(makeMesh('stretcher_head_pillow', makeRoundedBox(0.22 * S, 0.088 * S, L.bedW - 0.16 * S, 0.038 * S, 3, 2.15), matCanvas));
    pillow.position.set(-L.headLen + 0.14 * S, 0.056 * S, 0);
    pillow.rotation.y = (rand() - 0.5) * 0.05;
    const pillowStrap = makeMesh('stretcher_pillow_strap', makeRoundedBox(0.036 * S, 0.096 * S, L.bedW - 0.14 * S, 0.008 * S, 1, 2.5), matLeather);
    pillowStrap.position.set(-L.headLen + 0.14 * S, 0.056 * S, 0);
    backrestOff.add(pillow, pillowStrap);

    // 5. Under-Bed Sliding Wooden Field Medical Supply Tray (Prismatic Slide)
    const cradleHalfW = L.drawerW * 0.5 + 0.026 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'r' : 'l';
        const rail = makeMesh(`stretcher_tray_rail_${sTag}`, makeRoundedBox(0.030 * S, 0.095 * S, L.bedW - 0.06 * S, 0.006 * S, 1, 2.5), matWoodDark);
        rail.position.set(sx * cradleHalfW, L.drawerY + 0.015 * S, 0);
        animGroup.add(rail);
    }
    const rearPanel = markNamedPart(makeMesh('stretcher_rear_service_panel', makeRecessedPanel(L.drawerW + 0.06 * S, 0.105 * S, 0.030 * S, 0.018 * S, 0.014 * S, 0.005 * S), matWoodDark));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.drawerY + 0.012 * S, -L.poleZ + 0.045 * S);
    animGroup.add(rearPanel);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.poleZ - 0.035 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('stretcher_supply_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('stretcher_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('stretcher_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, -0.022 * S, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    mountSurfaceDecal('stretcher_tray_plaque_decal', drawerFront, decalPlaqueMat, [0.16 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.020 * S], conformToSurface: 'auto'
    });

    const gauzeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.004 * S], [0.036 * S, 0.068 * S], [0, 0.072 * S]], 10);
    for (let i = 0; i < 2; i++) {
        const gauze = makeMesh(`stretcher_tray_gauze_${i}`, gauzeGeo, matCanvas);
        gauze.position.set(-0.12 * S + i * 0.088 * S, -L.drawerH * 0.24, -L.drawerD * 0.44);
        drawerOff.add(gauze);
    }
    gauzeGeo.dispose();

    const vialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.028 * S, 0.056 * S], [0.014 * S, 0.068 * S], [0.016 * S, 0.080 * S], [0, 0.082 * S]], 10);
    const vialGlass = makeMesh('stretcher_tray_vial_glass', vialGeo, matGlass, false);
    vialGlass.position.set(0.11 * S, -L.drawerH * 0.24, -L.drawerD * 0.42);
    const vialLiquid = makeMesh('stretcher_tray_vial_core', makeRoundedBox(0.032 * S, 0.038 * S, 0.032 * S, 0.012 * S, 2, 2.2), matGlow, false);
    vialLiquid.position.set(0.11 * S, -L.drawerH * 0.05, -L.drawerD * 0.42);
    const pouch = makeMesh('stretcher_tray_pouch', makeRoundedBox(0.14 * S, 0.046 * S, 0.10 * S, 0.014 * S, 2, 2.3), matLeather);
    pouch.position.set(0.06 * S, -L.drawerH * 0.06, -L.drawerD * 0.72);
    drawerOff.add(vialGlass, vialLiquid, pouch);
    vialGeo.dispose();

    // 6. Optional Field Kit: Leather Restraint Straps, Rolled Wool Blanket & Brass Field Lantern
    if (hasFieldKit) {
        const strapXs = [L.headHingeX + 0.20 * S, L.bedLen * 0.5 - 0.42 * S];
        for (const [idx, sx] of strapXs.entries()) {
            const strapTop = markNamedPart(makeMesh(`stretcher_restraint_strap_${idx}`, makeRoundedBox(0.058 * S, 0.012 * S, L.bedW - 0.01 * S, 0.004 * S, 1, 2.5), matLeather));
            strapTop.position.set(sx, L.bedY + 0.020 * S, 0);
            const buckle = makeMesh(`stretcher_strap_buckle_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.6)), matBrass);
            buckle.position.set(sx, L.bedY + 0.024 * S, L.poleZ - 0.075 * S);
            const strapTail = makeMesh(`stretcher_strap_tail_${idx}`, makeRoundedBox(0.050 * S, 0.085 * S, 0.012 * S, 0.004 * S, 1, 2.5), matLeather);
            strapTail.position.set(sx, L.bedY - 0.032 * S, -L.poleZ - 0.028 * S);
            animGroup.add(strapTop, buckle, strapTail);
        }

        const rollX = L.bedLen * 0.5 - 0.14 * S;
        const rollGeo = makeLatheProfile([
            [0, -(L.bedW * 0.42)],
            [0.068 * S, -(L.bedW * 0.41)],
            [0.072 * S, 0],
            [0.068 * S, L.bedW * 0.41],
            [0, L.bedW * 0.42]
        ], 12);
        const blanketRoll = markNamedPart(makeMesh('stretcher_blanket_roll', rollGeo, matBlanket));
        blanketRoll.rotation.x = Math.PI * 0.5;
        blanketRoll.position.set(rollX, L.bedY + 0.080 * S, 0);
        blanketRoll.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(blanketRoll);
        rollGeo.dispose();

        for (const sz of [-1, 1]) {
            const cinch = makeMesh(`stretcher_blanket_cinch_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.155 * S, 0.155 * S, 0.024 * S, 0.045 * S, 2, 2.2), matLeather);
            cinch.position.set(rollX, L.bedY + 0.080 * S, sz * 0.14 * S);
            animGroup.add(cinch);
        }

        const postX = -L.bedLen * 0.5 + 0.05 * S;
        const postZ = L.poleZ + 0.028 * S;
        const clampBox = makeMesh('stretcher_lantern_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.5)), matIron);
        clampBox.position.set(postX, L.bedY, L.poleZ + 0.010 * S);
        animGroup.add(clampBox);

        makeStrutBetween('stretcher_lantern_post', [postX, L.bedY + 0.015 * S, postZ], [postX, L.bedY + 0.42 * S, postZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('stretcher_lantern_hook', [postX, L.bedY + 0.415 * S, postZ], [postX - 0.095 * S, L.bedY + 0.44 * S, postZ + 0.035 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanX = postX - 0.095 * S;
        const lanZ = postZ + 0.035 * S;
        const lanTopY = L.bedY + 0.43 * S;
        const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0.008 * S], [L.rLantern * 0.65, 0.042 * S], [0.012 * S, 0.060 * S], [0, 0.064 * S]], 10);
        const lanBaseGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.08, 0.008 * S], [L.rLantern * 0.96, 0.044 * S], [0, 0.048 * S]], 10);
        const lanGlobeGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.84, 0.008 * S], [L.rLantern * 0.92, 0.065 * S], [L.rLantern * 0.80, 0.122 * S], [0, 0.128 * S]], 12);

        const lanCap = markNamedPart(makeMesh('stretcher_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.064 * S, lanZ);
        const lanGlobe = makeMesh('stretcher_lantern_globe', lanGlobeGeo, matGlass, false);
        lanGlobe.position.set(lanX, lanTopY - 0.185 * S, lanZ);
        const lanBase = makeMesh('stretcher_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanTopY - 0.228 * S, lanZ);
        const lanFlame = makeMesh('stretcher_lantern_flame', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        lanFlame.position.set(lanX, lanTopY - 0.125 * S, lanZ);
        animGroup.add(lanCap, lanGlobe, lanBase, lanFlame);
        lanCapGeo.dispose();
        lanBaseGeo.dispose();
        lanGlobeGeo.dispose();
    }

    // 7. Standard Ergonomic & Mechanism Sockets + Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.bedY + 0.015 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0.12 * S, L.bedY + 0.015 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [-L.headLen * 0.5, 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stretcher_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_stretcher_tray', type: 'box', parentNode: drawerOff, layer: 'prop' });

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