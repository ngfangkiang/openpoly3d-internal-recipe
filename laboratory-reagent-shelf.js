// Asset: laboratory_reagent_shelf | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical reagent storage tower with recessed safety cabinet, sliding vial drawer, seismic rails & glassware.

export const meta = {
    id: 'laboratory_reagent_shelf',
    name: 'Laboratory Reagent Shelf',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['laboratory', 'reagent', 'shelf', 'chemistry', 'cabinet', 'clinic', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'chemistry_amber', 'biohazard_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Steel 3-Tier', values: { colorway: 'clinical_steel', accentColor: '', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Amber 2-Tier', values: { colorway: 'chemistry_amber', accentColor: '', widthSpan: 0.95, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Bio-Lab', values: { colorway: 'biohazard_slate', accentColor: '', widthSpan: 1.50, shelfTiers: 4, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Lab Telemetry', values: { colorway: 'clinical_steel', accentColor: '#00E5FF', widthSpan: 1.25, shelfTiers: 3, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low Chemistry Rack', values: { colorway: 'chemistry_amber', accentColor: '#FF9E2C', widthSpan: 1.35, shelfTiers: 2, openAmount: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lab_fume_hood_bench', 'clinical_centrifuge_station', 'reagent_bottle_crate', 'mobile_lab_utility_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_steel', 'chemistry_amber', 'biohazard_slate'], 'clinical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_steel: {
            shell: '#E8EEF2', trim: '#B8C4D0', epoxy: '#2E343E', frame: '#4A5564',
            amberGlass: '#A65B1A', liquidA: '#1E88E5', liquidB: '#26A69A', liquidC: '#EF5350',
            glow: '#00E5FF', hazard: '#F2B705'
        },
        chemistry_amber: {
            shell: '#EFE7D8', trim: '#C8A86B', epoxy: '#36322E', frame: '#4E463F',
            amberGlass: '#8C4314', liquidA: '#3B8C5A', liquidB: '#D97706', liquidC: '#7E57C2',
            glow: '#FF9E2C', hazard: '#E69F00'
        },
        biohazard_slate: {
            shell: '#3F4854', trim: '#9AA7B4', epoxy: '#1F242B', frame: '#2B313B',
            amberGlass: '#994C18', liquidA: '#00C853', liquidB: '#00B0FF', liquidC: '#FF3B6B',
            glow: '#39FF14', hazard: '#FFD600'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierSpacing = 0.30 * S;
    const counterY = 0.78 * S;
    const towerH = (0.16 * S) + shelfTiers * tierSpacing + 0.14 * S;

    const L = strictLayout({
        S,
        shelfTiers,
        unitW: widthSpan * S,
        cabD: 0.56 * S,
        upperD: 0.36 * S,
        footH: 0.06 * S,
        plinthH: 0.06 * S,
        cabH: 0.48 * S,
        drawerBayH: 0.14 * S,
        topThick: 0.04 * S,
        counterY,
        wallT: 0.032 * S,
        doorThick: 0.024 * S,
        drawerStroke: 0.28 * S,
        tierSpacing,
        towerH,
        totalH: counterY + towerH,
        postW: 0.042 * S,
        shelfThick: 0.026 * S,
        headerH: 0.11 * S,
        rFoot: 0.026 * S,
        rRail: 0.008 * S,
        rBottle: 0.034 * S,
        rFlask: 0.040 * S,
        rTube: 0.011 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matShell = makeMat('mat_lab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matEpoxy = makeMat('mat_lab_epoxy', 'secondary_trim', {
        color: pal.epoxy, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_lab_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matAmberGlass = makeMat('mat_reagent_amber', 'glass_clear', {
        color: pal.amberGlass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matClearGlass = makeMat('mat_reagent_clear', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquidA = makeMat('mat_reagent_liq_a', 'cloth_accent', {
        color: pal.liquidA, roughness: 0.15, metalness: 0.06,
        emissive: pal.liquidA, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.liquidA, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.liquidA, nightEmissiveIntensity: 0.45
    });
    const matLiquidB = makeMat('mat_reagent_liq_b', 'cloth_accent', {
        color: pal.liquidB, roughness: 0.15, metalness: 0.06,
        emissive: pal.liquidB, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.liquidB, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.liquidB, nightEmissiveIntensity: 0.45
    });
    const matLiquidC = makeMat('mat_reagent_liq_c', 'cloth_accent', {
        color: pal.liquidC, roughness: 0.15, metalness: 0.06
    });
    const matHazard = makeMat('mat_lab_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.04
    });
    const matGlow = makeMat('mat_lab_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_lab_header', (ctx, w, h) => {
        ctx.fillStyle = '#182028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.hazard;
        ctx.beginPath();
        ctx.moveTo(46, 20); ctx.lineTo(74, 70); ctx.lineTo(18, 70); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#182028';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', 46, 63, 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('REAGENT STORAGE', 94, 44, 270);
        ctx.fillStyle = '#9BB8CC';
        ctx.font = '18px monospace';
        ctx.fillText('CLASS B · VENTED RACK', 94, 72, 270);
        ctx.fillStyle = '#0C131A';
        ctx.fillRect(w - 128, 16, 110, 64);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('20.4C', w - 73, 56, 98);
    }, {
        width: 512, height: 96, transparent: false, roughness: 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_lab_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(Math.PI * 0.25);
        const s = w * 0.62;
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
        ctx.strokeStyle = '#1C2228';
        ctx.lineWidth = 10;
        ctx.strokeRect(-s * 0.44, -s * 0.44, s * 0.88, s * 0.88);
        ctx.restore();
        ctx.fillStyle = '#1C2228';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', w * 0.5, h * 0.52, w * 0.4);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ACID', w * 0.5, h * 0.72, w * 0.5);
    }, { width: 256, height: 256, transparent: true, alphaTest: 0.35, roughness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_shell) matByName.mat_lab_shell.color.set(p.shell);
        if (matByName.mat_lab_epoxy) matByName.mat_lab_epoxy.color.set(p.epoxy);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.trim);
        if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
        if (matByName.mat_lab_hazard) matByName.mat_lab_hazard.color.set(p.hazard);
        if (matByName.mat_reagent_liq_a) {
            matByName.mat_reagent_liq_a.color.set(p.liquidA);
            setDayEmissive(matByName.mat_reagent_liq_a, p.liquidA, 0.08);
            setNightEmissive(matByName.mat_reagent_liq_a, p.liquidA, 0.45);
        }
        if (matByName.mat_reagent_liq_b) {
            matByName.mat_reagent_liq_b.color.set(p.liquidB);
            setDayEmissive(matByName.mat_reagent_liq_b, p.liquidB, 0.08);
            setNightEmissive(matByName.mat_reagent_liq_b, p.liquidB, 0.45);
        }
        if (matByName.mat_lab_led) {
            matByName.mat_lab_led.color.set(g);
            setDayEmissive(matByName.mat_lab_led, g, 0.25);
            setNightEmissive(matByName.mat_lab_led, g, 1.55);
        }
    });

    // ---- 1. Leveling Feet & Lower Plinth ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.018 * S],
        [L.rFoot * 0.55, 0.024 * S], [L.rFoot * 0.42, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`shelf_foot_${tag}`, footGeo, matEpoxy);
            foot.position.set(sx * (L.unitW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('cabinet_base_plinth', makeRoundedBox(
        L.unitW - 0.04 * S, L.plinthH, L.cabD - 0.04 * S, 0.010 * S, 2, smoothVal
    ), matFrame));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // ---- 2. Lower Chemical Safety Cabinet (True Recessed Cavity) ----
    const cabCenterY = L.footH + L.plinthH + L.cabH * 0.5;
    const cabBody = markNamedPart(makeMesh('cabinet_lower_body', makeRecessedPanel(
        L.unitW, L.cabH, L.cabD, L.wallT, L.cabD * 0.80, 0.008 * S, { upAxis: '+z' }
    ), matShell));
    cabBody.position.set(0, cabCenterY, 0);
    animGroup.add(cabBody);

    const cabInnerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(
        L.unitW - L.wallT * 2.1, 0.018 * S, L.cabD * 0.72, 0.005 * S, 1, 2.5
    ), matFrame);
    cabInnerShelf.position.set(0, cabCenterY + 0.01 * S, -0.02 * S);
    animGroup.add(cabInnerShelf);

    // Chemical Jerrycans inside lower cabinet
    const jugGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.11 * S, 0.016 * S, 2, 2.3);
    const jugCapGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 8);
    for (let i = 0; i < 2; i++) {
        const jx = (i === 0 ? -0.22 : 0.22) * S;
        const jy = L.footH + L.plinthH + L.wallT + 0.09 * S;
        const jug = makeMesh(`cabinet_chem_jug_${i + 1}`, jugGeo, i === 0 ? matHazard : matShell);
        jug.position.set(jx, jy, -0.04 * S);
        jug.rotation.y = i === 0 ? 0.12 : -0.18;
        const cap = makeMesh(`cabinet_chem_cap_${i + 1}`, jugCapGeo, matEpoxy);
        cap.position.set(jx + 0.025 * S, jy + 0.088 * S, -0.04 * S);
        animGroup.add(jug, cap);
    }
    jugGeo.dispose(); jugCapGeo.dispose();

    // Twin Front Safety Doors (Hinged at ±X, swinging outward +Z)
    const doorW = (L.unitW - 0.024 * S) * 0.5;
    const doorH = L.cabH - 0.022 * S;
    const doorZ = L.cabD * 0.5 + 0.008 * S;
    const maxOpenRad = 1.48;

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (L.unitW * 0.5 - 0.008 * S);
        const limits = isLeft ? { y: [0, 110] } : { y: [-110, 0] };
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, cabCenterY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(pivot, `door_${tag}_offset`, {
            rot: [0, (isLeft ? 1 : -1) * openAmount * maxOpenRad, 0]
        });
        const leafCenterX = -sgn * (doorW * 0.5);
        const leaf = markNamedPart(makeMesh(`cabinet_door_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(doorW - 0.006 * S, doorH, L.doorThick, 0.008 * S, 2, smoothVal)
        ), matShell));
        leaf.position.set(leafCenterX, 0, L.doorThick * 0.5);
        doorOff.add(leaf);

        // Door vent louvers
        for (let v = 0; v < 3; v++) {
            const louver = makeMesh(`door_${tag}_louver_${v + 1}`, makeRoundedBox(
                doorW * 0.52, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5
            ), matFrame);
            louver.position.set(leafCenterX, -doorH * 0.28 + v * 0.032 * S, L.doorThick + 0.004 * S);
            doorOff.add(louver);
        }

        // Brushed steel vertical pull handle near center seam
        const handleX = -sgn * (doorW - 0.045 * S);
        const handle = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.016 * S, 0.13 * S, 0.022 * S, 0.005 * S, 1, 2.5)
        ), matSteel);
        handle.position.set(handleX, 0.05 * S, L.doorThick + 0.014 * S);
        doorOff.add(handle);

        // Subtle hinge knuckles
        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const knuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`,
                new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.034 * S, 8), matSteel);
            knuckle.position.set(0, hy, 0.004 * S);
            doorOff.add(knuckle);
        }

        if (isLeft) {
            mountSurfaceDecal('door_l_hazard_decal', leaf, hazardDecalMat, [0.13 * S, 0.13 * S], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S]
            });
        }
    }

    // ---- 3. Upper Reagent Drawer Bay + Prismatic Slide Drawer ----
    const drawerBayY = L.footH + L.plinthH + L.cabH + L.drawerBayH * 0.5;
    const drawerBay = makeMesh('cabinet_drawer_bay', makeRecessedPanel(
        L.unitW, L.drawerBayH, L.cabD, L.wallT, L.cabD * 0.84, 0.006 * S, { upAxis: '+z' }
    ), matShell);
    drawerBay.position.set(0, drawerBayY, 0);
    animGroup.add(drawerBay);

    const drawerW = L.unitW - L.wallT * 2.4;
    const drawerH = L.drawerBayH - 0.032 * S;
    const drawerD = L.cabD * 0.78;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerBayY, L.cabD * 0.5 + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh('reagent_drawer_box', makeRecessedPanel(
        drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.76, 0.005 * S, { upAxis: '+y' }
    ), matFrame));
    drawerBox.position.set(0, 0, -drawerD * 0.5 - 0.004 * S);
    const drawerFace = makeMesh('reagent_drawer_face', bakeConvexEdgeHighlight(
        makeRoundedBox(L.unitW - 0.022 * S, L.drawerBayH - 0.016 * S, L.doorThick, 0.007 * S, 2, smoothVal)
    ), matShell);
    drawerFace.position.set(0, 0, L.doorThick * 0.5);
    const drawerPull = makeMesh('reagent_drawer_pull', bakeConvexEdgeHighlight(
        makeRoundedBox(0.18 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)
    ), matSteel);
    drawerPull.position.set(0, 0, L.doorThick + 0.014 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // Vial tray organizer inside sliding drawer
    const vialMatList = [matLiquidA, matLiquidB, matLiquidC, matHazard];
    const vialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.055 * S], [0.009 * S, 0.068 * S], [0, 0.068 * S]], 8);
    for (let vi = 0; vi < 4; vi++) {
        const vx = (-0.18 + vi * 0.12) * S;
        const vial = makeMesh(`drawer_sample_vial_${vi + 1}`, vialGeo, vialMatList[vi]);
        vial.position.set(vx, -drawerH * 0.34, -drawerD * 0.36);
        drawerOff.add(vial);
    }
    vialGeo.dispose();

    // ---- 4. Epoxy Countertop with Spill Containment Lip ----
    const countertop = markNamedPart(makeMesh('lab_epoxy_countertop', bakeConvexEdgeHighlight(
        makeRoundedBox(L.unitW + 0.03 * S, L.topThick, L.cabD + 0.03 * S, 0.012 * S, 2, smoothVal)
    ), matEpoxy));
    countertop.position.set(0, L.counterY - L.topThick * 0.5, 0.006 * S);
    animGroup.add(countertop);

    // ---- 5. Upper Reagent Tower Uprights, Rear Service Panel & Header ----
    const upperZ = -(L.cabD - L.upperD) * 0.5 + 0.015 * S;
    const postHalfX = L.unitW * 0.5 - L.postW * 0.5 - 0.018 * S;
    const postHalfZ = L.upperD * 0.5 - L.postW * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`tower_upright_${tag}`, makeRoundedBox(
                L.postW, L.towerH, L.postW, 0.009 * S, 2, smoothVal
            ), matFrame));
            post.position.set(sx * postHalfX, L.counterY + L.towerH * 0.5 - 0.01 * S, upperZ + sz * postHalfZ);
            animGroup.add(post);
        }
    }

    // Rear Backsplash, Cable Conduit & Louvered Service Panel (-Z detail for BACK 3/4)
    const backPanel = markNamedPart(makeMesh('tower_rear_backboard', makeRecessedPanel(
        L.unitW - L.postW * 2.1, L.towerH - L.headerH, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }
    ), matShell));
    backPanel.position.set(0, L.counterY + (L.towerH - L.headerH) * 0.5, upperZ - L.upperD * 0.5 + 0.016 * S);
    animGroup.add(backPanel);

    const rearCabService = makeMesh('cabinet_rear_service_panel', makeRecessedPanel(
        L.unitW - 0.14 * S, L.cabH + L.drawerBayH - 0.08 * S, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }
    ), matFrame);
    rearCabService.position.set(0, cabCenterY + 0.06 * S, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearCabService);

    makeStrutBetween('rear_power_conduit',
        [L.unitW * 0.30, L.footH + 0.14 * S, -L.cabD * 0.5 - 0.024 * S],
        [L.unitW * 0.30, L.totalH - 0.08 * S, upperZ - L.upperD * 0.5 - 0.016 * S],
        0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

    // Overhead Canopy Header + Exhaust Collar (TOP_DOWN detail)
    const headerY = L.totalH - L.headerH * 0.5;
    const headerBeam = markNamedPart(makeMesh('tower_header_canopy', bakeConvexEdgeHighlight(
        makeRoundedBox(L.unitW + 0.02 * S, L.headerH, L.upperD + 0.03 * S, 0.014 * S, 2, smoothVal)
    ), matShell));
    headerBeam.position.set(0, headerY, upperZ + 0.01 * S);
    animGroup.add(headerBeam);

    const ductCollarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S],
        [0.072 * S, 0.032 * S], [0.072 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const exhaustCollar = markNamedPart(makeMesh('tower_exhaust_duct', ductCollarGeo, matFrame));
    exhaustCollar.position.set(-L.unitW * 0.24, L.totalH - 0.008 * S, upperZ - 0.02 * S);
    animGroup.add(exhaustCollar);
    ductCollarGeo.dispose();

    const ventCap = makeMesh('tower_top_vent_box', makeRecessedPanel(
        0.26 * S, 0.038 * S, 0.16 * S, 0.018 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' }
    ), matFrame);
    ventCap.position.set(L.unitW * 0.20, L.totalH + 0.014 * S, upperZ);
    animGroup.add(ventCap);

    // Front Safety Header Plaque + 512px Telemetry Decal
    const plaqueW = Math.min(L.unitW * 0.62, 0.68 * S);
    const plaqueH = L.headerH * 0.72;
    const headerPlaque = markNamedPart(makeMesh('tower_header_plaque', makeRoundedBox(
        plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.5
    ), matFrame));
    mountOnBounds(headerPlaque, headerBeam, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('tower_header_decal', headerPlaque, headerDecalMat, [plaqueW * 0.92, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Under-canopy status LED strip
    const topLedStrip = makeMesh('tower_status_led_bar', makeRoundedBox(
        L.unitW * 0.72, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5
    ), matGlow, false);
    topLedStrip.position.set(0, L.totalH - L.headerH - 0.004 * S, upperZ + L.upperD * 0.36);
    animGroup.add(topLedStrip);

    // ---- 6. Dynamic Shelf Tiers, Seismic Guard Rails & Reagent Glassware ----
    const amberBottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.11 * S],
        [L.rBottle * 0.42, 0.14 * S], [L.rBottle * 0.42, 0.165 * S], [0, 0.165 * S]
    ], 10);
    const bottleCapGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.48, 0], [L.rBottle * 0.48, 0.026 * S], [0, 0.026 * S]
    ], 8);
    const bottleLabelGeo = makeLatheProfile([
        [0, 0.028 * S], [L.rBottle + 0.002 * S, 0.028 * S], [L.rBottle + 0.002 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);

    const flaskOuterGeo = makeLatheProfile([
        [0, 0], [L.rFlask, 0], [L.rFlask * 0.96, 0.015 * S],
        [L.rFlask * 0.34, 0.125 * S], [L.rFlask * 0.34, 0.165 * S], [L.rFlask * 0.40, 0.172 * S], [0, 0.172 * S]
    ], 10);
    const flaskLiquidGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rFlask * 0.86, 0.006 * S], [L.rFlask * 0.62, 0.068 * S], [0, 0.068 * S]
    ], 10);

    const reagentMats = [matLiquidA, matLiquidB, matLiquidC];
    const innerSpanW = L.unitW - L.postW * 2.2;
    const shelfD = L.upperD - 0.03 * S;
    const railZ = upperZ + shelfD * 0.5 - 0.014 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.counterY + 0.18 * S + t * L.tierSpacing;
        const deck = markNamedPart(makeMesh(`reagent_shelf_tier_${t + 1}`, makeRoundedBox(
            innerSpanW, L.shelfThick, shelfD, 0.007 * S, 2, smoothVal
        ), matEpoxy));
        deck.position.set(0, shelfTopY - L.shelfThick * 0.5, upperZ);
        animGroup.add(deck);

        // Seismic stainless guard rail across shelf front
        const railY = shelfTopY + 0.038 * S;
        makeStrutBetween(`shelf_rail_t${t + 1}`,
            [-postHalfX, railY, railZ], [postHalfX, railY, railZ],
            L.rRail, matSteel, { parent: animGroup, embed: 0.012 * S });

        // Under-shelf LED strip on top tier
        if (t === L.shelfTiers - 1) {
            const subLed = makeMesh(`shelf_led_t${t + 1}`, makeRoundedBox(
                innerSpanW * 0.68, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5
            ), matGlow, false);
            subLed.position.set(0, shelfTopY - L.shelfThick - 0.004 * S, upperZ + shelfD * 0.34);
            animGroup.add(subLed);
        }

        // Populate shelf with alternating amber reagent bottles & Erlenmeyer flasks
        const slotCount = Math.max(4, Math.min(7, Math.floor(innerSpanW / (0.165 * S))));
        const usableW = innerSpanW - 0.14 * S;
        for (let bi = 0; bi < slotCount; bi++) {
            const frac = slotCount > 1 ? bi / (slotCount - 1) : 0.5;
            const bx = (frac - 0.5) * usableW + (rand() - 0.5) * 0.018 * S;
            const bz = upperZ + (rand() - 0.5) * 0.05 * S;
            const isFlask = (bi + t) % 2 === 1;
            const bScale = 0.88 + rand() * 0.22;

            if (isFlask) {
                const liqMat = reagentMats[(bi + t) % reagentMats.length];
                const liq = makeMesh(`reagent_flask_liq_t${t + 1}_${bi + 1}`, flaskLiquidGeo, liqMat);
                liq.position.set(bx, shelfTopY - 0.002 * S, bz);
                liq.scale.set(bScale, bScale, bScale);
                const flask = makeMesh(`reagent_flask_t${t + 1}_${bi + 1}`, flaskOuterGeo, matClearGlass, false);
                flask.position.set(bx, shelfTopY - 0.002 * S, bz);
                flask.scale.set(bScale, bScale, bScale);
                animGroup.add(liq, flask);
            } else {
                const bottle = makeMesh(`reagent_bottle_t${t + 1}_${bi + 1}`, amberBottleGeo, matAmberGlass, false);
                bottle.position.set(bx, shelfTopY - 0.002 * S, bz);
                bottle.scale.set(bScale, bScale, bScale);
                const label = makeMesh(`reagent_label_t${t + 1}_${bi + 1}`, bottleLabelGeo, matShell);
                label.position.set(bx, shelfTopY - 0.002 * S, bz);
                label.scale.set(bScale, bScale, bScale);
                const cap = makeMesh(`reagent_cap_t${t + 1}_${bi + 1}`, bottleCapGeo, matEpoxy);
                cap.position.set(bx, shelfTopY + 0.160 * S * bScale, bz);
                cap.scale.set(bScale, bScale, bScale);
                animGroup.add(bottle, label, cap);
            }
        }

        if (t < 3) {
            addSocket(`slot_${t + 1}`, animGroup, [0, shelfTopY, upperZ + 0.02 * S], [0, 0, 0], {
                accepts: ['pickup', 'prop_small', 'vfx_status']
            });
        }
    }
    amberBottleGeo.dispose(); bottleCapGeo.dispose(); bottleLabelGeo.dispose();
    flaskOuterGeo.dispose(); flaskLiquidGeo.dispose();

    // ---- 7. Countertop Test-Tube Rack (Hero Focal Detail on Counter) ----
    const rackX = -L.unitW * 0.28;
    const rackZ = L.cabD * 0.20;
    const rackBase = markNamedPart(makeMesh('counter_test_tube_rack', makeRoundedBox(
        0.22 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.5
    ), matSteel));
    rackBase.position.set(rackX, L.counterY + 0.008 * S, rackZ);
    const rackTop = makeMesh('counter_rack_bar', makeRoundedBox(
        0.22 * S, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.5
    ), matSteel);
    rackTop.position.set(rackX, L.counterY + 0.078 * S, rackZ);
    animGroup.add(rackBase, rackTop);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`rack_post_${sx > 0 ? 'l' : 'r'}`,
            [rackX + sx * 0.095 * S, L.counterY + 0.01 * S, rackZ],
            [rackX + sx * 0.095 * S, L.counterY + 0.08 * S, rackZ],
            0.006 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
    }

    const tubeGeo = makeLatheProfile([[0, 0], [L.rTube, 0.008 * S], [L.rTube, 0.125 * S], [L.rTube * 1.15, 0.130 * S], [0, 0.130 * S]], 8);
    const tubeFillGeo = makeLatheProfile([[0, 0.005 * S], [L.rTube * 0.80, 0.010 * S], [L.rTube * 0.80, 0.065 * S], [0, 0.065 * S]], 8);
    for (let ti = 0; ti < 5; ti++) {
        const tx = rackX + (-0.068 + ti * 0.034) * S;
        const fill = makeMesh(`test_tube_liq_${ti + 1}`, tubeFillGeo, reagentMats[ti % reagentMats.length]);
        fill.position.set(tx, L.counterY + 0.014 * S, rackZ);
        const tube = makeMesh(`test_tube_${ti + 1}`, tubeGeo, matClearGlass, false);
        tube.position.set(tx, L.counterY + 0.014 * S, rackZ);
        animGroup.add(fill, tube);
    }
    tubeGeo.dispose(); tubeFillGeo.dispose();

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0.10 * S, L.counterY, L.cabD * 0.18], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -drawerH * 0.25, -drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.totalH, upperZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_cabinet_lower', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.counterY * 0.5, 0],
        halfExtents: [L.unitW * 0.5 + 0.015 * S, L.counterY * 0.5, L.cabD * 0.5 + 0.015 * S]
    });
    addCollider({
        name: 'col_shelf_tower', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.counterY + L.towerH * 0.5, upperZ],
        halfExtents: [L.unitW * 0.5 + 0.01 * S, L.towerH * 0.5, L.upperD * 0.5 + 0.015 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}