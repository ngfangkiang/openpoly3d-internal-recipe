// Asset: speaker_lectern_podium | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Role: Campus & Conference Speaker Lectern Podium (Hinged Sloped Desk + Sliding Notes Drawer)
// Rig: hinge_mechanism (lid_pivot + drawer_notes_pivot prismatic_slide, bottom-only alignment)

export const meta = {
    id: 'speaker_lectern_podium',
    name: 'Speaker Lectern Podium',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['public_speaking', 'openable_lid', 'openable_drawer', 'surface_placement'],
    sceneTags: ['lectern', 'podium', 'speaker', 'campus', 'auditorium', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_academy', 'obsidian_keynote'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.76, min: 0.62, max: 0.96, step: 0.06 },
        hasMicAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Grand Lectern', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 0.76, hasMicAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Stand', values: { colorway: 'oak_academy', accentColor: '', widthSpan: 0.62, hasMicAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Keynote Podium', values: { colorway: 'obsidian_keynote', accentColor: '', widthSpan: 0.96, hasMicAndLamp: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Auditorium', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 0.82, hasMicAndLamp: true, openAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Seminar Oak', values: { colorway: 'oak_academy', accentColor: '#00E5FF', widthSpan: 0.76, hasMicAndLamp: false, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['auditorium_velvet_chair', 'campus_chalkboard_easel', 'stage_floor_monitor', 'conference_water_pitcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_academy', 'obsidian_keynote'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.62, 0.96, 0.76);
    const hasMicAndLamp = options.hasMicAndLamp !== undefined ? Boolean(options.hasMicAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMicAndLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B23', woodDark: '#472315', trim: '#D4A24C', metal: '#2F353F', velvet: '#7E2430', glow: '#FF9E2C', crestBg: '#2C1810' },
        oak_academy: { wood: '#B6854F', woodDark: '#825B32', trim: '#C69D48', metal: '#3B424D', velvet: '#274E46', glow: '#FFF0A8', crestBg: '#1F3A34' },
        obsidian_keynote: { wood: '#353C47', woodDark: '#232830', trim: '#C2CDD8', metal: '#1B1F26', velvet: '#244A8F', glow: '#00E5FF', crestBg: '#162033' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topW = widthSpan * S;
    const wingW = 0.085 * S;
    const lidW = Math.max(0.40 * S, topW - wingW * 2.0 - 0.024 * S);
    const bodyW = topW * 0.76;
    const bodyD = 0.44 * S;
    const baseW = bodyW + 0.14 * S;
    const baseD = bodyD + 0.14 * S;
    const footH = 0.022 * S;
    const plinthStep1H = 0.056 * S;
    const plinthStep2H = 0.038 * S;
    const plinthTopY = footH + plinthStep1H + plinthStep2H;
    const bodyH = 0.78 * S;
    const bodyTopY = plinthTopY + bodyH;
    const friezeH = 0.125 * S;
    const friezeTopY = bodyTopY + friezeH;
    const trayH = 0.056 * S;
    const lidHingeY = friezeTopY + trayH * 0.85;
    const topD = 0.56 * S;
    const lidHingeZ = -topD * 0.40;
    const lidD = topD * 0.86;
    const sideThick = 0.044 * S;
    const innerW = bodyW - sideThick * 2.0;

    const L = strictLayout({
        S, topW, topD, wingW, lidW, lidD,
        lidThick: 0.032 * S, slopeRad: 0.21,
        baseW, baseD, footH, plinthStep1H, plinthStep2H, plinthTopY,
        bodyW, bodyD, bodyH, bodyTopY, sideThick, innerW,
        frontPanelD: 0.052 * S,
        friezeH, friezeTopY, trayH, trayD: topD * 0.76,
        lidHingeY, lidHingeZ,
        drawerW: innerW - 0.024 * S, drawerH: friezeH - 0.026 * S,
        drawerD: bodyD * 0.78, drawerStroke: 0.24 * S,
        drawerY: bodyTopY + friezeH * 0.5,
        drawerRestZ: -bodyD * 0.5 + 0.018 * S,
        plaqueW: Math.min(bodyW * 0.54, 0.30 * S),
        plaqueH: Math.min(bodyH * 0.34, 0.26 * S),
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_podium_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_podium_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matTrim = makeMat('mat_podium_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_podium_dark_metal', 'metal_hardware', { color: pal.metal, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matVelvet = makeMat('mat_podium_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_podium_rubber', 'secondary_trim', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matPaper = makeMat('mat_podium_paper', 'primary_surface', { color: '#F5EFE2', roughness: 0.84, metalness: 0.0 });
    const matGlass = makeMat('mat_podium_glass', 'glass_clear', { color: '#B7E2F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_podium_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.crestBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.round(w * 0.032);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.lineWidth = Math.round(w * 0.012);
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        const cx = w * 0.5, cy = h * 0.44, rSeal = w * 0.22;
        ctx.beginPath();
        ctx.arc(cx, cy, rSeal, 0, Math.PI * 2);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.round(w * 0.018);
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rSeal * 0.65);
        ctx.lineTo(cx + rSeal * 0.48, cy + rSeal * 0.35);
        ctx.lineTo(cx - rSeal * 0.48, cy + rSeal * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy + rSeal * 0.04, rSeal * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(h * 0.095)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACADEMY FORUM', cx, h * 0.80, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.32, transparent: false });

    const matTimerDecal = makeCanvasDecal('mat_podium_timer_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.arc(w * 0.16, h * 0.30, h * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#94A3B8';
        ctx.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON AIR', w * 0.25, h * 0.30, w * 0.65);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(h * 0.38)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('08:45', w * 0.5, h * 0.70, w * 0.84);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_podium_wood) matByName.mat_podium_wood.color.set(p.wood);
        if (matByName.mat_podium_wood_dark) matByName.mat_podium_wood_dark.color.set(p.woodDark);
        if (matByName.mat_podium_trim) matByName.mat_podium_trim.color.set(p.trim);
        if (matByName.mat_podium_dark_metal) matByName.mat_podium_dark_metal.color.set(p.metal);
        if (matByName.mat_podium_velvet) matByName.mat_podium_velvet.color.set(p.velvet);
        if (matByName.mat_podium_glow) {
            matByName.mat_podium_glow.color.set(g);
            setDayEmissive(matByName.mat_podium_glow, g, 0.18);
            setNightEmissive(matByName.mat_podium_glow, g, 1.55);
        }
        if (matByName.mat_podium_timer_decal) {
            setDayEmissive(matByName.mat_podium_timer_decal, g, 0.22);
            setNightEmissive(matByName.mat_podium_timer_decal, g, 1.10);
        }
    });

    // ---- 1. Stepped Plinth & Leveling Feet ----
    const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.020 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`podium_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.065 * S), 0, sz * (L.baseD * 0.5 - 0.065 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthLower = markNamedPart(makeMesh('podium_plinth_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthStep1H, L.baseD, 0.014 * S, 2, L.smoothness)), matWoodDark));
    plinthLower.position.set(0, L.footH + L.plinthStep1H * 0.5, 0);
    const plinthBrassBand = makeMesh('podium_plinth_brass_band', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.022 * S, 0.014 * S, L.baseD - 0.022 * S, 0.005 * S, 1, 2.5)), matTrim);
    plinthBrassBand.position.set(0, L.footH + L.plinthStep1H + 0.005 * S, 0);
    const plinthUpper = markNamedPart(makeMesh('podium_plinth_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.064 * S, L.plinthStep2H, L.baseD - 0.064 * S, 0.012 * S, 2, L.smoothness)), matWood));
    plinthUpper.position.set(0, L.footH + L.plinthStep1H + L.plinthStep2H * 0.5 + 0.006 * S, 0);
    animGroup.add(plinthLower, plinthBrassBand, plinthUpper);

    // ---- 2. Main Pedestal Column, Front Wainscoting & Crest Plaque ----
    const bodyCenterY = L.plinthTopY + L.bodyH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`podium_side_wall_${tag}`, makeRoundedBox(L.sideThick, L.bodyH + 0.016 * S, L.bodyD, 0.010 * S, 2, L.smoothness), matWood));
        sideWall.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5), bodyCenterY, 0);
        const pilaster = makeMesh(`podium_front_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.018 * S, 0.032 * S, 0.008 * S, 2, 2.4)), matWoodDark);
        pilaster.position.set(sgn * (L.bodyW * 0.5 - 0.024 * S), bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
        const pilasterCap = makeMesh(`podium_pilaster_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.020 * S, 0.042 * S, 0.005 * S, 1, 2.5)), matTrim);
        pilasterCap.position.set(sgn * (L.bodyW * 0.5 - 0.024 * S), L.bodyTopY - 0.010 * S, L.bodyD * 0.5 + 0.008 * S);
        animGroup.add(sideWall, pilaster, pilasterCap);
    }

    const frontPanel = markNamedPart(makeMesh('podium_front_wainscot', makeRecessedPanel(L.innerW + 0.020 * S, L.bodyH + 0.010 * S, L.frontPanelD, 0.046 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    frontPanel.position.set(0, bodyCenterY, L.bodyD * 0.5 - L.frontPanelD * 0.5 + 0.004 * S);
    animGroup.add(frontPanel);

    const plaqueBoss = makeMesh('podium_plaque_boss', makeRoundedBox(L.plaqueW * 0.88, L.plaqueH * 0.88, 0.032 * S, 0.006 * S, 1, 2.5), matWoodDark);
    plaqueBoss.position.set(0, bodyCenterY + L.bodyH * 0.14, L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(plaqueBoss);

    const plaqueFrame = markNamedPart(makeMesh('podium_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.006 * S, 2, 2.4)), matTrim));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, L.bodyH * 0.14, 0], animGroup);
    mountSurfaceDecal('podium_crest_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.88], { face: '+z', surfaceOffset: 0.0045 });

    const frontAccentBar = makeMesh('podium_front_accent_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matGlow, false);
    frontAccentBar.position.set(0, L.plinthTopY + 0.055 * S, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(frontAccentBar);

    // ---- 3. Rear Speaker Storage Bay, Shelves & Props (-Z Polish) ----
    const shelfD = L.bodyD - L.frontPanelD - 0.022 * S;
    const shelfZ = -L.frontPanelD * 0.5 - 0.004 * S;
    const shelfLowerY = L.plinthTopY + L.bodyH * 0.34;
    const shelfUpperY = L.plinthTopY + L.bodyH * 0.72;
    const shelfLower = markNamedPart(makeMesh('podium_shelf_lower', makeRoundedBox(L.innerW + 0.024 * S, 0.024 * S, shelfD, 0.006 * S, 1, 2.5), matWoodDark));
    shelfLower.position.set(0, shelfLowerY, shelfZ);
    const shelfUpper = markNamedPart(makeMesh('podium_shelf_upper', makeRoundedBox(L.innerW + 0.024 * S, 0.024 * S, shelfD, 0.006 * S, 1, 2.5), matWoodDark));
    shelfUpper.position.set(0, shelfUpperY, shelfZ);
    const shelfLip = makeMesh('podium_shelf_brass_rail', makeRoundedBox(L.innerW + 0.012 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    shelfLip.position.set(0, shelfUpperY + 0.020 * S, -L.bodyD * 0.5 + 0.024 * S);
    animGroup.add(shelfLower, shelfUpper, shelfLip);

    // Wireless receiver box on lower shelf + cable routing channel
    const rxBox = makeMesh('podium_audio_receiver', makeRoundedBox(L.innerW * 0.46, 0.048 * S, 0.16 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    rxBox.position.set(-L.innerW * 0.16, shelfLowerY + 0.036 * S, shelfZ + 0.02 * S);
    const rxLed = makeMesh('podium_audio_led', makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    rxLed.position.set(-L.innerW * 0.16 + 0.05 * S, shelfLowerY + 0.042 * S, shelfZ - 0.060 * S);
    const cableConduit = makeMesh('podium_rear_cable_duct', makeRoundedBox(0.042 * S, L.bodyH * 0.92, 0.032 * S, 0.008 * S, 1, 2.5), matDarkMetal);
    cableConduit.position.set(L.innerW * 0.5 - 0.032 * S, bodyCenterY, L.bodyD * 0.5 - L.frontPanelD - 0.014 * S);
    animGroup.add(rxBox, rxLed, cableConduit);

    // Speech binder & frosted glass carafe on upper rear shelf
    const binder = makeMesh('podium_speech_binder', makeRoundedBox(0.18 * S, 0.034 * S, 0.22 * S, 0.006 * S, 1, 2.5), matVelvet);
    binder.position.set(-L.innerW * 0.18, shelfUpperY + 0.029 * S, shelfZ + 0.01 * S);
    binder.rotation.y = 0.04;
    const carafeGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.055 * S], [0.026 * S, 0.125 * S],
        [0.032 * S, 0.155 * S], [0.026 * S, 0.155 * S], [0, 0.145 * S]
    ], 12);
    const carafe = makeMesh('podium_water_carafe', carafeGeo, matGlass);
    carafe.position.set(L.innerW * 0.22, shelfUpperY + 0.010 * S, shelfZ - 0.01 * S);
    animGroup.add(binder, carafe);
    carafeGeo.dispose();

    // ---- 4. Upper Frieze, Sliding Notes Drawer & Top Storage Bay ----
    const friezeFront = makeMesh('podium_frieze_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.friezeH, 0.048 * S, 0.010 * S, 2, L.smoothness)), matWoodDark);
    friezeFront.position.set(0, L.drawerY, L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(friezeFront);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const friezeSide = makeMesh(`podium_frieze_side_${tag}`, makeRoundedBox(L.sideThick + 0.018 * S, L.friezeH, L.bodyD + 0.024 * S, 0.010 * S, 2, L.smoothness), matWoodDark);
        friezeSide.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5 + 0.008 * S), L.drawerY, 0);
        animGroup.add(friezeSide);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_notes_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_notes_offset', { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('podium_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('podium_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matWood);
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('podium_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, -0.022 * S);
    const cueCards = makeMesh('podium_drawer_cue_cards', makeRoundedBox(0.13 * S, 0.014 * S, 0.09 * S, 0.003 * S, 1, 2.5), matPaper);
    cueCards.position.set(-0.04 * S, -L.drawerH * 0.24, L.drawerD * 0.45);
    cueCards.rotation.y = -0.05;
    drawerOff.add(drawerBox, drawerFront, drawerPull, cueCards);

    // Top recessed storage tray + stationary shoulder wings
    const topTray = markNamedPart(makeMesh('podium_top_storage_tray', makeRecessedPanel(L.lidW, L.trayH, L.trayD, 0.024 * S, L.trayH * 0.76, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    topTray.position.set(0, L.friezeTopY + L.trayH * 0.5 - 0.004 * S, 0.01 * S);
    const trayLiner = makeMesh('podium_tray_velvet_liner', makeRoundedBox(L.lidW - 0.056 * S, 0.008 * S, L.trayD - 0.056 * S, 0.003 * S, 1, 2.5), matVelvet);
    trayLiner.position.set(0, L.friezeTopY + 0.016 * S, 0.01 * S);
    animGroup.add(topTray, trayLiner);

    const wingCentersX = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.lidW * 0.5 + L.wingW * 0.5 + 0.008 * S);
        wingCentersX[tag] = wx;
        const wing = markNamedPart(makeMesh(`podium_shoulder_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.trayH + 0.016 * S, L.topD * 0.84, 0.012 * S, 2, L.smoothness)), matWood));
        wing.position.set(wx, L.friezeTopY + L.trayH * 0.5 + 0.002 * S, 0.01 * S);
        animGroup.add(wing);
        makeStrutBetween(`podium_wing_corbel_${tag}`, [sgn * (L.bodyW * 0.5 - 0.015 * S), L.bodyTopY + 0.01 * S, 0.01 * S], [wx, L.friezeTopY + 0.01 * S, 0.01 * S], [0.022 * S, 0.016 * S], matWoodDark, { parent: animGroup, embed: 0.015 * S });
    }

    // Speaker countdown timer bezel on rear -Z top rim
    const timerBezel = markNamedPart(makeMesh('podium_speaker_timer_bezel', makeRoundedBox(0.14 * S, 0.058 * S, 0.036 * S, 0.008 * S, 2, 2.4), matDarkMetal));
    timerBezel.position.set(0, L.friezeTopY + L.trayH * 0.42, -L.topD * 0.41);
    animGroup.add(timerBezel);
    mountSurfaceDecal('podium_speaker_timer_screen', timerBezel, matTimerDecal, [0.122 * S, 0.044 * S], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 5. Hinged Sloped Reading Desk (lid_pivot at rear Z <= 0) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (40 * Math.PI / 180), 0, 0], pos: [0, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, -0.028 * S], [0.011 * S, -0.028 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]], 8);
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`podium_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sgn * L.lidW * 0.30, 0, 0);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const deskCenterZ = L.lidD * 0.48;
    const deskCenterY = Math.sin(L.slopeRad) * deskCenterZ + L.lidThick * 0.5;
    const deskBoard = markNamedPart(makeMesh('podium_reading_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.012 * S, 2, L.smoothness)), matWood));
    deskBoard.position.set(0, deskCenterY, deskCenterZ);
    deskBoard.rotation.x = -L.slopeRad;

    const blotter = makeMesh('podium_desk_blotter', makeRoundedBox(L.lidW - 0.09 * S, 0.008 * S, L.lidD - 0.11 * S, 0.004 * S, 1, 2.5), matVelvet);
    blotter.position.set(0, deskCenterY + Math.cos(L.slopeRad) * (L.lidThick * 0.5 + 0.004 * S), deskCenterZ - Math.sin(L.slopeRad) * (L.lidThick * 0.5 + 0.004 * S));
    blotter.rotation.x = -L.slopeRad;

    const bookstop = markNamedPart(makeMesh('podium_desk_bookstop', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.04 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matTrim));
    bookstop.position.set(0, L.lidThick + 0.012 * S, 0.026 * S);
    bookstop.rotation.x = -L.slopeRad;

    const scriptPage = makeMesh('podium_speech_script', makeRoundedBox(0.21 * S, 0.006 * S, 0.27 * S, 0.002 * S, 1, 2.5), matPaper);
    scriptPage.position.set(0.02 * S, deskCenterY + Math.cos(L.slopeRad) * (L.lidThick * 0.5 + 0.011 * S), deskCenterZ - Math.sin(L.slopeRad) * (L.lidThick * 0.5 + 0.011 * S));
    scriptPage.rotation.set(-L.slopeRad, 0.03, 0);

    lidOff.add(deskBoard, blotter, bookstop, scriptPage);

    // ---- 6. Gooseneck Condenser Microphone & Articulated Reading Lamp ----
    if (hasMicAndLamp) {
        const wingTopY = L.friezeTopY + L.trayH + 0.008 * S;

        // Right stationary wing (-X): Gooseneck Condenser Microphone
        const micX = wingCentersX.r;
        const micZ = 0.09 * S;
        const micMountGeo = makeLatheProfile([[0, -0.010 * S], [0.026 * S, -0.010 * S], [0.026 * S, 0.012 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const micMount = markNamedPart(makeMesh('podium_mic_mount', micMountGeo, matTrim));
        micMount.position.set(micX, wingTopY, micZ);
        animGroup.add(micMount);
        micMountGeo.dispose();

        const micPts = [
            [micX, wingTopY + 0.018 * S, micZ],
            [micX - 0.015 * S, wingTopY + 0.14 * S, micZ + 0.02 * S],
            [micX + 0.035 * S, wingTopY + 0.25 * S, micZ - 0.03 * S],
            [micX + 0.12 * S, wingTopY + 0.29 * S, micZ - 0.11 * S],
            [micX + 0.17 * S, wingTopY + 0.27 * S, micZ - 0.16 * S]
        ];
        const micNeck = markNamedPart(makeMesh('podium_mic_gooseneck', makeTaperedTube(micPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.006 * S, 0.006 * S], 18, 8), matDarkMetal));
        animGroup.add(micNeck);

        const micRingGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0, 0.010 * S]], 10);
        const micRing = makeMesh('podium_mic_status_ring', micRingGeo, matGlow, false);
        micRing.position.set(micX + 0.17 * S, wingTopY + 0.27 * S, micZ - 0.16 * S);
        micRing.rotation.set(-0.95, 0.55, 0);
        const micFoamGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.006 * S], [0.018 * S, 0.026 * S], [0.014 * S, 0.048 * S], [0, 0.056 * S]], 10);
        const micFoam = markNamedPart(makeMesh('podium_mic_windscreen', micFoamGeo, matRubber));
        micFoam.position.set(micX + 0.174 * S, wingTopY + 0.266 * S, micZ - 0.166 * S);
        micFoam.rotation.set(-0.95, 0.55, 0);
        animGroup.add(micRing, micFoam);
        micRingGeo.dispose(); micFoamGeo.dispose();

        // Left stationary wing (+X): Articulated Brass Reading Lamp
        const lampX = wingCentersX.l;
        const lampZ = 0.10 * S;
        const lampBaseGeo = makeLatheProfile([[0, -0.010 * S], [0.028 * S, -0.010 * S], [0.028 * S, 0.014 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]], 10);
        const lampBase = markNamedPart(makeMesh('podium_lamp_mount', lampBaseGeo, matTrim));
        lampBase.position.set(lampX, wingTopY, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const lampPts = [
            [lampX, wingTopY + 0.020 * S, lampZ],
            [lampX + 0.020 * S, wingTopY + 0.18 * S, lampZ + 0.03 * S],
            [lampX - 0.035 * S, wingTopY + 0.30 * S, lampZ + 0.01 * S],
            [lampX - 0.14 * S, wingTopY + 0.32 * S, lampZ - 0.04 * S]
        ];
        const lampArm = markNamedPart(makeMesh('podium_lamp_arm', makeTaperedTube(lampPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 16, 8), matTrim));
        const lampHead = markNamedPart(makeMesh('podium_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.040 * S, 0.008 * S, 2, 2.4)), matDarkMetal));
        lampHead.position.set(lampX - 0.16 * S, wingTopY + 0.315 * S, lampZ - 0.045 * S);
        lampHead.rotation.set(0.28, 0.18, -0.10);
        const lampLed = makeMesh('podium_lamp_led_bar', makeRoundedBox(0.135 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lampLed.position.set(lampX - 0.16 * S, wingTopY + 0.303 * S, lampZ - 0.043 * S);
        lampLed.rotation.set(0.28, 0.18, -0.10);
        animGroup.add(lampArm, lampHead, lampLed);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('top_stack', lidOff, [0, deskCenterY + Math.cos(L.slopeRad) * (L.lidThick * 0.5 + 0.008 * S), deskCenterZ], [-L.slopeRad, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.friezeTopY + 0.022 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_2', animGroup, [0, shelfLowerY + 0.014 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.innerW * 0.22, shelfUpperY + 0.014 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthLower, plinthUpper], { name: 'col_podium_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontPanel, shelfLower, shelfUpper], { name: 'col_podium_column', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([deskBoard, bookstop], { name: 'col_podium_desk', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}