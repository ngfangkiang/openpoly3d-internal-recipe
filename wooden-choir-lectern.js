// Asset: wooden_choir_lectern | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'wooden_choir_lectern',
    name: 'Wooden Choir Lectern',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['choir_lectern', 'tilting_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['lectern', 'choir', 'music', 'podium', 'wood', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_oak', options: ['cathedral_oak', 'abbey_walnut', 'ivory_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deskWidth: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.84, step: 0.06 },
        hasSconcesAndHymnal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Oak Lectern', values: { colorway: 'cathedral_oak', accentColor: '', deskWidth: 0.68, hasSconcesAndHymnal: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Chapel Stand', values: { colorway: 'ivory_maple', accentColor: '', deskWidth: 0.54, hasSconcesAndHymnal: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Choir Master', values: { colorway: 'abbey_walnut', accentColor: '', deskWidth: 0.84, hasSconcesAndHymnal: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evensong Candlelight', values: { colorway: 'cathedral_oak', accentColor: '#FF9E2C', deskWidth: 0.74, hasSconcesAndHymnal: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Choir Podium', values: { colorway: 'abbey_walnut', accentColor: '#FFD57A', deskWidth: 0.78, hasSconcesAndHymnal: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['choir_riser_bench', 'brass_music_stand', 'pipe_organ_console', 'velvet_choir_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_oak', 'abbey_walnut', 'ivory_maple'], 'cathedral_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deskWidth = clamp(options.deskWidth, 0.54, 0.84, 0.68);
    const hasSconcesAndHymnal = options.hasSconcesAndHymnal !== undefined ? Boolean(options.hasSconcesAndHymnal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deskWidth, hasSconcesAndHymnal, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_oak: { wood: '#9A673B', woodDark: '#6A4222', trim: '#D4A24C', velvet: '#8E2434', paper: '#F5EBD6', glow: '#FF9E2C' },
        abbey_walnut: { wood: '#694327', woodDark: '#472B17', trim: '#C9963E', velvet: '#244A3E', paper: '#F0E4CC', glow: '#FFB84D' },
        ivory_maple: { wood: '#D2B082', woodDark: '#A57F50', trim: '#C6B07B', velvet: '#2B4E84', paper: '#FAF4E6', glow: '#FFE38A' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: Math.max(2.3, Math.min(2.6, roleProfile.smoothness || 2.45)),
        footH: 0.055 * S,
        plinthLowW: Math.max(0.50, deskWidth * 0.78) * S,
        plinthLowH: 0.058 * S,
        plinthLowD: 0.46 * S,
        plinthTopW: Math.max(0.42, deskWidth * 0.64) * S,
        plinthTopH: 0.048 * S,
        plinthTopD: 0.37 * S,
        pedW: Math.max(0.32, deskWidth * 0.50) * S,
        pedH: 0.72 * S,
        pedD: 0.28 * S,
        drawerW: Math.max(0.24, deskWidth * 0.38) * S,
        drawerH: 0.11 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.18 * S,
        corniceW: Math.max(0.42, deskWidth * 0.66) * S,
        corniceH: 0.052 * S,
        corniceD: 0.34 * S,
        cubbyW: Math.max(0.46, deskWidth * 0.76) * S,
        cubbyH: 0.125 * S,
        cubbyD: 0.38 * S,
        deskW: deskWidth * S,
        deskThick: 0.036 * S,
        deskD: 0.48 * S,
        deskSlopeRad: 0.27,
        hasSconcesAndHymnal: hasSconcesAndHymnal ? 1 : 0
    });

    const matWood = makeMat('mat_lectern_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_lectern_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle' });
    const matBrass = makeMat('mat_lectern_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matVelvet = makeMat('mat_lectern_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_lectern_paper', 'primary_surface', { color: pal.paper, roughness: 0.84, metalness: 0.0 });
    const matGlass = makeMat('mat_lectern_glass', 'glass_clear', { color: '#EAF4FA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_lectern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_choir_crest', (ctx, w, h) => {
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6D98C';
        ctx.font = `bold ${Math.round(h * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♪', w * 0.5, h * 0.44, w * 0.34);
        ctx.font = `bold ${Math.round(h * 0.13)}px Georgia, serif`;
        ctx.fillText('SCHOLA CANTORUM', w * 0.5, h * 0.78, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.32, metalness: 0.35, transparent: false });

    const decalSheetMusic = makeCanvasDecal('decal_hymnal_score', (ctx, w, h) => {
        ctx.fillStyle = '#F6ECD8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B89B72';
        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.90);
        ctx.fillStyle = '#5A2A22';
        ctx.font = `bold ${Math.round(h * 0.065)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('HYMNUS CHORI', w * 0.5, h * 0.14, w * 0.76);
        ctx.strokeStyle = '#3B3026';
        ctx.lineWidth = 2;
        for (let staff = 0; staff < 4; staff++) {
            const baseY = h * (0.24 + staff * 0.17);
            for (let ln = 0; ln < 5; ln++) {
                ctx.beginPath();
                ctx.moveTo(w * 0.12, baseY + ln * h * 0.018);
                ctx.lineTo(w * 0.88, baseY + ln * h * 0.018);
                ctx.stroke();
            }
            ctx.fillStyle = '#2A211B';
            for (let n = 0; n < 7; n++) {
                const nx = w * (0.18 + n * 0.105);
                const ny = baseY + ((n * 2 + staff) % 5) * h * 0.018;
                ctx.beginPath();
                ctx.ellipse(nx, ny, w * 0.022, h * 0.012, -0.3, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(nx + w * 0.016, ny - h * 0.055, 2.2, h * 0.055);
            }
        }
    }, { width: 256, height: 320, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lectern_wood) matByName.mat_lectern_wood.color.set(p.wood);
        if (matByName.mat_lectern_wood_dark) matByName.mat_lectern_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lectern_brass) matByName.mat_lectern_brass.color.set(p.trim);
        if (matByName.mat_lectern_velvet) matByName.mat_lectern_velvet.color.set(p.velvet);
        if (matByName.mat_lectern_paper) matByName.mat_lectern_paper.color.set(p.paper);
        if (matByName.mat_lectern_glow) {
            matByName.mat_lectern_glow.color.set(g);
            setDayEmissive(matByName.mat_lectern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lectern_glow, g, 1.55);
        }
    });

    // 1. Turned bun feet & stepped plinth base
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.036 * S, 0.018 * S],
        [0.034 * S, 0.036 * S], [0.024 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0.038 * S], [0.029 * S, 0.038 * S], [0.030 * S, L.footH], [0, L.footH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthLowW * 0.40);
            const fz = sz * (L.plinthLowD * 0.38);
            const foot = markNamedPart(makeMesh(`lectern_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`lectern_foot_collar_${tag}`, footCollarGeo, matBrass);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose(); footCollarGeo.dispose();

    const plinthLowY = L.footH + L.plinthLowH * 0.5 - 0.004 * S;
    const plinthLow = markNamedPart(makeMesh('lectern_plinth_low', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.014 * S, 2, L.smoothness)), matWoodDark));
    plinthLow.position.set(0, plinthLowY, 0);
    animGroup.add(plinthLow);

    const plinthTopY = L.footH + L.plinthLowH - 0.006 * S + L.plinthTopH * 0.5;
    const plinthTop = markNamedPart(makeMesh('lectern_plinth_top', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.012 * S, 2, L.smoothness)), matWood));
    plinthTop.position.set(0, plinthTopY, 0);
    animGroup.add(plinthTop);

    // 2. Pedestal column, wainscoted front & ceremonial rear facade, cheek buttresses
    const pedBotY = L.footH + L.plinthLowH + L.plinthTopH - 0.012 * S;
    const pedCenterY = pedBotY + L.pedH * 0.5;
    const pedCore = markNamedPart(makeMesh('lectern_pedestal_core', makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.012 * S, 2, L.smoothness), matWood));
    pedCore.position.set(0, pedCenterY, 0);
    animGroup.add(pedCore);

    const pilasterW = 0.042 * S;
    const pilasterGeo = makeRoundedBox(pilasterW, L.pedH + 0.008 * S, pilasterW, 0.008 * S, 2, L.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`lectern_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matWoodDark);
            pil.position.set(sx * (L.pedW * 0.5 - pilasterW * 0.28), pedCenterY, sz * (L.pedD * 0.5 - pilasterW * 0.28));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const frontWainscotH = L.pedH * 0.58;
    const frontWainscotY = pedBotY + frontWainscotH * 0.5 + 0.03 * S;
    const frontWainscot = markNamedPart(makeMesh('lectern_front_wainscot', makeRecessedPanel(L.pedW - 0.075 * S, frontWainscotH, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matWood));
    frontWainscot.position.set(0, frontWainscotY, L.pedD * 0.5 + 0.004 * S);
    animGroup.add(frontWainscot);

    const rearWainscot = markNamedPart(makeMesh('lectern_rear_wainscot', makeRecessedPanel(L.pedW - 0.075 * S, L.pedH - 0.06 * S, 0.030 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    rearWainscot.position.set(0, pedCenterY, -L.pedD * 0.5 - 0.004 * S);
    animGroup.add(rearWainscot);

    const crestW = Math.min(L.pedW - 0.14 * S, 0.20 * S);
    const crestH = crestW * 0.76;
    const rearPlaqueFrame = markNamedPart(makeMesh('lectern_rear_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(crestW, crestH, 0.016 * S, 0.005 * S, 2, 2.5)), matBrass));
    mountOnBounds(rearPlaqueFrame, rearWainscot, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('lectern_rear_crest_decal', rearPlaqueFrame, decalCrest, [crestW * 0.86, crestH * 0.84], { face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto' });

    const buttressPts = [
        [0, 0], [0.068 * S, 0], [0.056 * S, L.pedH * 0.22],
        [0.034 * S, L.pedH * 0.55], [0.062 * S, L.pedH * 0.88],
        [0.088 * S, L.pedH], [0, L.pedH]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`lectern_buttress_${tag}`, buttressGeo, matWoodDark));
        buttress.position.set(sgn * (L.pedW * 0.5 - 0.012 * S), pedBotY, 0);
        if (sgn < 0) buttress.rotation.y = Math.PI;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // 3. Pull-out sheet-music drawer (+Z chorister side, prismatic_slide)
    const drawerY = pedBotY + L.pedH - L.drawerH * 0.5 - 0.035 * S;
    const drawerHousing = makeMesh('lectern_drawer_bay', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.038 * S, 0.045 * S, 0.018 * S, 0.032 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark);
    drawerHousing.position.set(0, drawerY, L.pedD * 0.5 - 0.008 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_music_pivot', animGroup, [0, drawerY, L.pedD * 0.5 + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('lectern_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH - 0.008 * S, L.drawerD, 0.016 * S, (L.drawerH - 0.008 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('lectern_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.006 * S, 0.022 * S, 0.006 * S, 2, L.smoothness)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('lectern_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    const scrollGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, L.drawerW * 0.68], [0, L.drawerW * 0.68]], 10);
    const musicScroll = makeMesh('lectern_drawer_scroll', scrollGeo, matPaper);
    musicScroll.rotation.z = Math.PI * 0.5;
    musicScroll.position.set(L.drawerW * 0.34, -0.018 * S, -L.drawerD * 0.38);
    const ribbonBand = makeMesh('lectern_scroll_band', makeRoundedBox(0.018 * S, 0.034 * S, 0.034 * S, 0.005 * S, 1, 2.4), matVelvet);
    ribbonBand.position.set(0, -0.018 * S, -L.drawerD * 0.38);
    drawerOff.add(drawerBox, drawerFront, drawerPull, musicScroll, ribbonBand);
    scrollGeo.dispose();

    // 4. Upper cornice, corbels & hollow under-desk sheet-music cubby
    const corniceY = pedBotY + L.pedH + L.corniceH * 0.5 - 0.008 * S;
    const cornice = markNamedPart(makeMesh('lectern_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.012 * S, 2, L.smoothness)), matWoodDark));
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    const cubbyY = corniceY + L.corniceH * 0.5 - 0.006 * S + L.cubbyH * 0.5;
    const cubbyTopY = cubbyY + L.cubbyH * 0.5;
    const cubbyBox = markNamedPart(makeMesh('lectern_music_cubby', makeRecessedPanel(L.cubbyW, L.cubbyH, L.cubbyD, 0.024 * S, L.cubbyH * 0.78, 0.008 * S, { upAxis: '+y' }), matWood));
    cubbyBox.position.set(0, cubbyY, 0);
    const cubbyVelvetFloor = makeMesh('lectern_cubby_lining', makeRoundedBox(L.cubbyW - 0.060 * S, 0.010 * S, L.cubbyD - 0.060 * S, 0.003 * S, 1, 2.5), matVelvet);
    cubbyVelvetFloor.position.set(0, cubbyY - L.cubbyH * 0.30, 0);
    const spareFolio = makeMesh('lectern_cubby_folio', makeRoundedBox(L.cubbyW * 0.58, 0.016 * S, L.cubbyD * 0.56, 0.004 * S, 1, 2.5), matPaper);
    spareFolio.position.set(-0.02 * S, cubbyY - L.cubbyH * 0.20, 0.01 * S);
    spareFolio.rotation.y = 0.08;
    animGroup.add(cubbyBox, cubbyVelvetFloor, spareFolio);

    // 5. Hinged sloped reading desk (lid_pivot at upper-rear rim -Z, opens upward with -X)
    const hingeZ = -L.cubbyD * 0.45;
    const hingeY = cubbyTopY + 0.036 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.56, 0, 0] });
    const lidSlope = makeOffsetGroup(lidOff, 'lid_slope_offset', { rot: [L.deskSlopeRad, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.056 * S], [0, 0.056 * S]], 10);
    for (const sgn of [-1, 1]) {
        const hPin = makeMesh(`lectern_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        hPin.rotation.z = Math.PI * 0.5;
        hPin.position.set(sgn * L.cubbyW * 0.32 + 0.028 * S, hingeY - 0.014 * S, hingeZ - 0.010 * S);
        animGroup.add(hPin);
    }
    hingeGeo.dispose();

    const deskCenterZ = L.deskD * 0.46;
    const deskSlab = markNamedPart(makeMesh('lectern_reading_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.deskThick, L.deskD, 0.012 * S, 2, L.smoothness)), matWood));
    deskSlab.position.set(0, 0, deskCenterZ);

    const deskVelvet = makeMesh('lectern_desk_velvet', makeRoundedBox(L.deskW - 0.085 * S, 0.008 * S, L.deskD - 0.085 * S, 0.004 * S, 1, 2.5), matVelvet);
    deskVelvet.position.set(0, L.deskThick * 0.5 + 0.003 * S, deskCenterZ);

    const bookStop = markNamedPart(makeMesh('lectern_book_stop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.03 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, L.smoothness)), matWoodDark));
    bookStop.position.set(0, L.deskThick * 0.5 + 0.014 * S, deskCenterZ + L.deskD * 0.5 - 0.016 * S);

    const brassRail = makeMesh('lectern_book_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.06 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
    brassRail.position.set(0, L.deskThick * 0.5 + 0.034 * S, deskCenterZ + L.deskD * 0.5 - 0.016 * S);
    lidSlope.add(deskSlab, deskVelvet, bookStop, brassRail);

    const claspGeo = makeRoundedBox(0.042 * S, L.deskThick + 0.008 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const clasp = makeMesh(`lectern_corner_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
            clasp.position.set(sx * (L.deskW * 0.5 - 0.016 * S), 0, deskCenterZ + sz * (L.deskD * 0.5 - 0.016 * S));
            lidSlope.add(clasp);
        }
    }
    claspGeo.dispose();

    // 6. Optional twin brass reading sconces & open choir hymnal book
    if (hasSconcesAndHymnal) {
        const bookY = L.deskThick * 0.5 + 0.014 * S;
        const bookZ = deskCenterZ + 0.03 * S;
        const pageW = Math.min(L.deskW * 0.34, 0.22 * S);
        const pageD = L.deskD * 0.58;
        const spine = markNamedPart(makeMesh('hymnal_spine', makeRoundedBox(0.034 * S, 0.022 * S, pageD + 0.016 * S, 0.006 * S, 2, 2.4), matWoodDark));
        spine.position.set(0, bookY, bookZ);
        lidSlope.add(spine);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cover = makeMesh(`hymnal_cover_${tag}`, makeRoundedBox(pageW + 0.014 * S, 0.010 * S, pageD + 0.016 * S, 0.004 * S, 1, 2.5), matWoodDark);
            cover.position.set(sgn * (pageW * 0.5 + 0.012 * S), bookY - 0.002 * S, bookZ);
            cover.rotation.z = -sgn * 0.06;
            const pageBlock = markNamedPart(makeMesh(`hymnal_pages_${tag}`, makeRoundedBox(pageW, 0.020 * S, pageD, 0.005 * S, 2, 2.4), matPaper));
            pageBlock.position.set(sgn * (pageW * 0.5 + 0.008 * S), bookY + 0.012 * S, bookZ);
            pageBlock.rotation.z = -sgn * 0.06;
            lidSlope.add(cover, pageBlock);
            mountSurfaceDecal(`hymnal_score_decal_${tag}`, pageBlock, decalSheetMusic, [pageW * 0.90, pageD * 0.90], { face: '+y', surfaceOffset: 0.004 * S, conformToSurface: 'auto' });
        }

        const ribbonGeo = makeTaperedTube([
            [0.004 * S, bookY + 0.024 * S, bookZ - pageD * 0.42],
            [0.012 * S, bookY + 0.026 * S, bookZ + pageD * 0.12],
            [0.020 * S, bookY + 0.030 * S, bookZ + pageD * 0.52],
            [0.022 * S, bookY - 0.018 * S, bookZ + pageD * 0.62]
        ], 0.009 * S, 12, 6, { profile: 'ribbon', aspect: 0.25 });
        const ribbon = makeMesh('hymnal_ribbon_bookmark', ribbonGeo, matVelvet);
        lidSlope.add(ribbon);

        // Twin side sconces mounted outside desk width so lid sweeps clear (0% -> 100%)
        const saucerGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.044 * S, 0.014 * S], [0.040 * S, 0.020 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const shadeGeo = makeLatheProfile([
            [0.026 * S, 0.014 * S], [0.038 * S, 0.055 * S], [0.032 * S, 0.115 * S], [0.028 * S, 0.115 * S], [0.033 * S, 0.055 * S], [0.022 * S, 0.014 * S]
        ], 14);
        const bulbGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mountX = sgn * (L.cubbyW * 0.5 - 0.004 * S);
            const outerX = sgn * (L.deskW * 0.5 + 0.072 * S);
            const armZ = -L.cubbyD * 0.18;
            const mountY = cubbyY + 0.008 * S;
            const cupY = cubbyTopY + 0.085 * S;

            const rosette = makeMesh(`sconce_rosette_${tag}`, makeRoundedBox(0.018 * S, 0.055 * S, 0.055 * S, 0.006 * S, 1, 2.5), matBrass);
            rosette.position.set(mountX, mountY, armZ);
            const armGeo = makeTaperedTube([
                [mountX - sgn * 0.010 * S, mountY, armZ],
                [sgn * (L.deskW * 0.5 + 0.025 * S), mountY - 0.018 * S, armZ],
                [outerX, mountY + 0.035 * S, armZ],
                [outerX, cupY + 0.006 * S, armZ]
            ], [0.010 * S, 0.009 * S, 0.008 * S, 0.009 * S], 12, 8);
            const arm = markNamedPart(makeMesh(`sconce_arm_${tag}`, armGeo, matBrass));
            const saucer = makeMesh(`sconce_saucer_${tag}`, saucerGeo, matBrass);
            saucer.position.set(outerX, cupY, armZ);
            const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(outerX, cupY + 0.044 * S, armZ);
            const shade = markNamedPart(makeMesh(`sconce_glass_${tag}`, shadeGeo, matGlass, false));
            shade.position.set(outerX, cupY, armZ);
            animGroup.add(rosette, arm, saucer, bulb, shade);
        }
        saucerGeo.dispose(); shadeGeo.dispose(); bulbGeo.dispose();
    }

    addSocket('top_stack', lidSlope, [0, L.deskThick * 0.5, deskCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, cubbyY - L.cubbyH * 0.16, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider([plinthLow, pedCore, cornice, cubbyBox], { name: 'col_lectern_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deskSlab, { name: 'col_lectern_desk', type: 'box', parentNode: lidSlope, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}