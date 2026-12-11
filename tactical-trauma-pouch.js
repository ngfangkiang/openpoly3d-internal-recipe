// Asset: tactical_trauma_pouch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical IFAK trauma pouch pickup with MOLLE webbing, rip-away back panel, Velcro med patch, tourniquet, trauma shears & chem-light.

export const meta = {
    id: 'tactical_trauma_pouch',
    name: 'Tactical Trauma Pouch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit', 'tactical_gear'],
    sceneTags: ['tactical', 'medical', 'trauma', 'pouch', 'ifak', 'medkit', 'loot', 'pickup', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'coyote_tan', 'midnight_ops', 'rescue_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouchFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        hasSideTourniquet: { type: 'boolean', group: 'structure', default: true },
        hasChemLightAndShears: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field IFAK Standard',
            values: { colorway: 'olive_drab', accentColor: '', pouchFullness: 1.0, hasSideTourniquet: true, hasChemLightAndShears: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Patrol Pouch',
            values: { colorway: 'coyote_tan', accentColor: '', pouchFullness: 0.78, hasSideTourniquet: false, hasChemLightAndShears: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Combat Medic Kit',
            values: { colorway: 'rescue_red', accentColor: '', pouchFullness: 1.22, hasSideTourniquet: true, hasChemLightAndShears: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Ops Chem-Lit',
            values: { colorway: 'midnight_ops', accentColor: '#00E5FF', pouchFullness: 1.06, hasSideTourniquet: true, hasChemLightAndShears: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tourniquet Recon Rig',
            values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', pouchFullness: 0.94, hasSideTourniquet: true, hasChemLightAndShears: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'field_med_injector', 'molle_ammo_rig', 'emergency_flare_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, mountPivotAtLocal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'midnight_ops', 'rescue_red'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouchFullness = clamp(options.pouchFullness, 0.78, 1.22, 1.0);
    const hasSideTourniquet = options.hasSideTourniquet !== undefined ? Boolean(options.hasSideTourniquet) : true;
    const hasChemLightAndShears = options.hasChemLightAndShears !== undefined ? Boolean(options.hasChemLightAndShears) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pouchFullness, hasSideTourniquet, hasChemLightAndShears, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_drab: {
            cordura: '#4D5D42',
            webbing: '#394531',
            rubber: '#2A2F35',
            accent: '#D13438',
            metal: '#48505A',
            chem: '#42F584',
            patchBg: '#2B3328'
        },
        coyote_tan: {
            cordura: '#9C825E',
            webbing: '#786144',
            rubber: '#34322F',
            accent: '#C93B3B',
            metal: '#504C47',
            chem: '#FF9E2C',
            patchBg: '#3D352A'
        },
        midnight_ops: {
            cordura: '#343B46',
            webbing: '#242A32',
            rubber: '#1C2026',
            accent: '#E03E48',
            metal: '#6A7684',
            chem: '#00E5FF',
            patchBg: '#1D222A'
        },
        rescue_red: {
            cordura: '#B8323A',
            webbing: '#4A2226',
            rubber: '#282C33',
            accent: '#F5F7FA',
            metal: '#B4C0CC',
            chem: '#FFE047',
            patchBg: '#232830'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const accentHex = resolveHex(accentColor, pal.accent);
    const chemHex = resolveHex(accentColor, pal.chem);

    const L = strictLayout({
        S,
        pouchFullness,
        bodyW: 0.275 * S,
        bodyH: 0.345 * S,
        bodyD: 0.165 * S * pouchFullness,
        baseH: 0.042 * S,
        seamGap: 0.016 * S,
        halfD: (0.165 * S * pouchFullness - 0.016 * S) * 0.5,
        velcroW: 0.175 * S,
        velcroH: 0.105 * S,
        velcroD: 0.014 * S,
        molleH: 0.032 * S,
        molleD: 0.012 * S,
        rChem: 0.017 * S,
        chemLen: 0.155 * S,
        rTq: 0.026 * S,
        tqH: 0.195 * S,
        rSnap: 0.011 * S
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth'
    });
    const matRubber = makeMat('mat_pouch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.04,
        microKind: 'rubber'
    });
    const matAccent = makeMat('mat_trauma_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.54, metalness: 0.04,
        microKind: 'cloth'
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_shears_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWhiteTab = makeMat('mat_tq_time_strap', 'cloth_accent', {
        color: '#EEF2F6', roughness: 0.52, metalness: 0.02, microKind: 'cloth'
    });
    const matChemShell = makeMat('mat_chemlight_shell', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matChemCore = makeMat('mat_chemlight_core', 'emissive_core', {
        color: chemHex, roughness: 0.14, metalness: 0.05,
        emissive: chemHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: chemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: chemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMedPatch = makeCanvasDecal('mat_med_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 8;
        ctx.setLineDash([18, 12]);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.setLineDash([]);

        const cx = w * 0.31;
        const cy = h * 0.50;
        const armL = h * 0.32;
        const armW = h * 0.13;
        ctx.fillStyle = colorway === 'rescue_red' ? '#F5F7FA' : '#D9383A';
        ctx.fillRect(cx - armW, cy - armL, armW * 2, armL * 2);
        ctx.fillRect(cx - armL, cy - armW, armL * 2, armW * 2);

        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK', w * 0.54, h * 0.40, w * 0.40);

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('TRAUMA', w * 0.54, h * 0.67, w * 0.40);
    }, { width: 512, height: 320, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const acc = rHex(applied.accentColor, p.accent);
        const ch = rHex(applied.accentColor, p.chem);
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.cordura);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_pouch_rubber) matByName.mat_pouch_rubber.color.set(p.rubber);
        if (matByName.mat_trauma_accent) matByName.mat_trauma_accent.color.set(acc);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_chemlight_core) {
            matByName.mat_chemlight_core.color.set(ch);
            setDayEmissive(matByName.mat_chemlight_core, ch, 0.38);
            setNightEmissive(matByName.mat_chemlight_core, ch, 1.45);
        }
    });

    // 1. Primary Clamshell Body & Rubberized Base
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.baseH, L.bodyD + 0.010 * S, 0.014 * S, 2, 2.35));
    const baseMesh = markNamedPart(makeMesh('pouch_rubber_base', baseGeo, matRubber));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.2);
    for (const [fi, fx, fz] of [
        [1, -0.34, 0.28], [2, 0.34, 0.28], [3, -0.34, -0.28], [4, 0.34, -0.28]
    ]) {
        const foot = makeMesh(`pouch_base_foot_${fi}`, footGeo, matRubber);
        foot.position.set(fx * L.bodyW, 0.005 * S, fz * L.bodyD);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const shellH = L.bodyH - L.baseH * 0.55;
    const shellCenterY = L.baseH * 0.55 + shellH * 0.5;
    const halfShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, shellH, L.halfD, 0.026 * S, 3, 2.45));

    const frontShell = markNamedPart(makeMesh('pouch_clamshell_front', halfShellGeo, matCordura));
    frontShell.position.set(0, shellCenterY, L.seamGap * 0.5 + L.halfD * 0.5);
    animGroup.add(frontShell);

    const rearShell = markNamedPart(makeMesh('pouch_clamshell_rear', halfShellGeo, matCordura));
    rearShell.position.set(0, shellCenterY, -(L.seamGap * 0.5 + L.halfD * 0.5));
    animGroup.add(rearShell);
    halfShellGeo.dispose();

    const zipTrackGeo = makeRoundedBox(L.bodyW - 0.014 * S, shellH - 0.012 * S, L.seamGap + 0.018 * S, 0.018 * S, 2, 2.3);
    const zipTrack = markNamedPart(makeMesh('pouch_zipper_track', zipTrackGeo, matRubber));
    zipTrack.position.set(0, shellCenterY, 0);
    animGroup.add(zipTrack);
    zipTrackGeo.dispose();

    // Dual upper zipper sliders & paracord pulls
    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const sx = sgn * (L.bodyW * 0.36);
        const sy = L.bodyH - 0.008 * S;
        const slider = makeMesh(`pouch_zipper_slider_${side}`, sliderGeo, matMetal);
        slider.position.set(sx, sy, 0);
        slider.rotation.z = -sgn * 0.38;
        animGroup.add(slider);

        const cordGeo = makeTaperedTube([
            [sx, sy + 0.006 * S, 0],
            [sx + sgn * 0.026 * S, sy + 0.024 * S, 0.012 * S],
            [sx + sgn * 0.036 * S, sy + 0.004 * S, 0.020 * S],
            [sx + sgn * 0.014 * S, sy - 0.002 * S, 0.008 * S]
        ], 0.0045 * S, 10, 6);
        animGroup.add(makeMesh(`pouch_zipper_pull_${side}`, cordGeo, matAccent));
        cordGeo.dispose();
    }
    sliderGeo.dispose();

    // 2. Front Face: Velcro Med Patch, MOLLE Webbing & Quick-Release Compression Buckle
    const frontZ = L.seamGap * 0.5 + L.halfD;
    const velcroGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.velcroW, L.velcroH, L.velcroD, 0.006 * S, 1, 2.3));
    const frontVelcro = markNamedPart(makeMesh('pouch_front_velcro_panel', velcroGeo, matWebbing));
    frontVelcro.position.set(0, L.bodyH * 0.69, frontZ + L.velcroD * 0.32);
    animGroup.add(frontVelcro);
    velcroGeo.dispose();

    mountSurfaceDecal('pouch_med_cross_decal', frontVelcro, matMedPatch, [L.velcroW * 0.88, L.velcroH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const molleFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.80, L.molleH, L.molleD, 0.004 * S, 1, 2.2));
    const stitchBarGeo = makeRoundedBox(0.008 * S, L.molleH + 0.004 * S, L.molleD + 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 2; i++) {
        const my = L.bodyH * (0.28 + i * 0.16);
        const strip = makeMesh(`pouch_front_molle_${i + 1}`, molleFrontGeo, matWebbing);
        strip.position.set(0, my, frontZ + L.molleD * 0.25);
        animGroup.add(strip);

        for (const [bi, bx] of [[1, -0.28], [2, 0], [3, 0.28]]) {
            const bar = makeMesh(`pouch_front_bartack_${i + 1}_${bi}`, stitchBarGeo, matRubber);
            bar.position.set(bx * L.bodyW, my, frontZ + L.molleD * 0.34);
            animGroup.add(bar);
        }
    }
    molleFrontGeo.dispose();
    stitchBarGeo.dispose();

    // Front vertical compression strap & chunky side-release buckle
    const compStrapGeo = makeRoundedBox(0.036 * S, L.bodyH * 0.36, 0.010 * S, 0.003 * S, 1, 2.2);
    const compStrap = makeMesh('pouch_front_comp_strap', compStrapGeo, matWebbing);
    compStrap.position.set(0, L.bodyH * 0.27, frontZ + L.molleD + 0.004 * S);
    animGroup.add(compStrap);
    compStrapGeo.dispose();

    const buckleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.024 * S, 0.007 * S, 2, 2.4));
    const buckleBody = markNamedPart(makeMesh('pouch_front_buckle', buckleBodyGeo, matRubber));
    buckleBody.position.set(0, L.bodyH * 0.36, frontZ + L.molleD + 0.012 * S);
    animGroup.add(buckleBody);
    buckleBodyGeo.dispose();

    const clipEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.3));
    const clipEar = makeMesh('pouch_front_buckle_ears', clipEarGeo, matMetal);
    clipEar.position.set(0, L.bodyH * 0.365, frontZ + L.molleD + 0.014 * S);
    animGroup.add(clipEar);
    clipEarGeo.dispose();

    // 3. Top Details: Arched Grab Handle, High-Vis Quick-Rip Tab & Shoulder D-Rings
    const handlePts = [
        [-L.bodyW * 0.30, L.bodyH - 0.014 * S, -0.006 * S],
        [-L.bodyW * 0.24, L.bodyH + 0.044 * S, -0.006 * S],
        [0, L.bodyH + 0.058 * S, -0.006 * S],
        [L.bodyW * 0.24, L.bodyH + 0.044 * S, -0.006 * S],
        [L.bodyW * 0.30, L.bodyH - 0.014 * S, -0.006 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('pouch_top_carry_handle', handleGeo, matWebbing)));
    handleGeo.dispose();

    const gripWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.3));
    const gripWrap = makeMesh('pouch_handle_rubber_grip', gripWrapGeo, matRubber);
    gripWrap.position.set(0, L.bodyH + 0.056 * S, -0.006 * S);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const ripTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.4));
    const ripTab = markNamedPart(makeMesh('pouch_quick_rip_tab', ripTabGeo, matAccent));
    ripTab.position.set(0, L.bodyH + 0.012 * S, L.seamGap * 0.5 + L.halfD * 0.48);
    ripTab.rotation.x = 0.28;
    animGroup.add(ripTab);
    ripTabGeo.dispose();

    const ripBeadGeo = makeRoundedBox(0.060 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.3);
    const ripBead = makeMesh('pouch_rip_tab_bead', ripBeadGeo, matRubber);
    ripBead.position.set(0, L.bodyH + 0.036 * S, L.seamGap * 0.5 + L.halfD * 0.55);
    ripBead.rotation.x = 0.28;
    animGroup.add(ripBead);
    ripBeadGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 16);
    const anchorTabGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.2);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ax = sgn * L.bodyW * 0.34;
        const tab = makeMesh(`pouch_top_anchor_${side}`, anchorTabGeo, matWebbing);
        tab.position.set(ax, L.bodyH - 0.004 * S, -L.halfD * 0.45);
        animGroup.add(tab);

        const ring = makeMesh(`pouch_top_dring_${side}`, dRingGeo, matMetal);
        ring.position.set(ax, L.bodyH + 0.016 * S, -L.halfD * 0.45);
        ring.rotation.y = Math.PI * 0.5;
        animGroup.add(ring);
    }
    dRingGeo.dispose();
    anchorTabGeo.dispose();

    // 4. Back Face (-Z): Rip-Away Backing Panel, 3x Horizontal PALS Rows & 2x Vertical Snap Straps
    const rearZ = -(L.seamGap * 0.5 + L.halfD);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.76, 0.016 * S, 0.010 * S, 2, 2.3));
    const backPlate = markNamedPart(makeMesh('pouch_rear_ripaway_panel', backPlateGeo, matRubber));
    backPlate.position.set(0, L.bodyH * 0.52, rearZ - 0.004 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const rearMolleGeo = makeRoundedBox(L.bodyW * 0.78, L.molleH * 0.92, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const ry = L.bodyH * (0.28 + i * 0.21);
        const rStrap = makeMesh(`pouch_rear_molle_h_${i + 1}`, rearMolleGeo, matWebbing);
        rStrap.position.set(0, ry, rearZ - 0.013 * S);
        animGroup.add(rStrap);
    }
    rearMolleGeo.dispose();

    const vertStrapGeo = makeRoundedBox(0.032 * S, L.bodyH * 0.68, 0.010 * S, 0.003 * S, 1, 2.2);
    const snapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSnap, 0], [L.rSnap, 0.007 * S], [L.rSnap * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 12));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const vx = sgn * L.bodyW * 0.24;
        const vStrap = makeMesh(`pouch_rear_molle_v_${side}`, vertStrapGeo, matCordura);
        vStrap.position.set(vx, L.bodyH * 0.51, rearZ - 0.022 * S);
        animGroup.add(vStrap);

        const snap = makeMesh(`pouch_rear_snap_${side}`, snapGeo, matMetal);
        snap.position.set(vx, L.bodyH * 0.22, rearZ - 0.026 * S);
        snap.rotation.x = -Math.PI * 0.5;
        animGroup.add(snap);
    }
    vertStrapGeo.dispose();
    snapGeo.dispose();

    // 5. Left Flank (-X): CAT Tactical Tourniquet in Elastic Loops
    if (hasSideTourniquet) {
        const tqX = -(L.bodyW * 0.5 + L.rTq * 0.92);
        const tqY = L.bodyH * 0.52;

        const tqBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTq * 1.95, L.tqH, L.rTq * 1.75, 0.011 * S, 2, 2.4));
        const tqBody = markNamedPart(makeMesh('tourniquet_body', tqBodyGeo, matRubber));
        tqBody.position.set(tqX, tqY, 0);
        animGroup.add(tqBody);
        tqBodyGeo.dispose();

        const tqTipGeo = makeRoundedBox(L.rTq * 1.55, 0.024 * S, L.rTq * 1.45, 0.006 * S, 1, 2.3);
        const tqTip = makeMesh('tourniquet_red_tip', tqTipGeo, matAccent);
        tqTip.position.set(tqX, tqY + L.tqH * 0.5 + 0.006 * S, 0);
        animGroup.add(tqTip);
        tqTipGeo.dispose();

        const windlassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.068 * S], [0.009 * S, -0.068 * S], [0.007 * S, -0.045 * S],
            [0.007 * S, 0.045 * S], [0.009 * S, 0.068 * S], [0, 0.068 * S]
        ], 10));
        const windlass = makeMesh('tourniquet_windlass_rod', windlassGeo, matMetal);
        windlass.position.set(tqX - L.rTq * 1.05, tqY + 0.010 * S, 0);
        windlass.rotation.x = 0.08;
        animGroup.add(windlass);
        windlassGeo.dispose();

        const cClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.034 * S, 0.005 * S, 1, 2.3));
        const cClip = makeMesh('tourniquet_c_clip', cClipGeo, matWebbing);
        cClip.position.set(tqX - L.rTq * 0.85, tqY + 0.048 * S, 0);
        animGroup.add(cClip);
        cClipGeo.dispose();

        const timeStrapGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.040 * S, 0.004 * S, 1, 2.2);
        const timeStrap = makeMesh('tourniquet_time_strap', timeStrapGeo, matWhiteTab);
        timeStrap.position.set(tqX - L.rTq * 0.90, tqY + 0.048 * S, 0);
        animGroup.add(timeStrap);
        timeStrapGeo.dispose();

        const loopGeo = makeRoundedBox(L.rTq * 2.55, 0.026 * S, L.rTq * 2.15, 0.008 * S, 1, 2.3);
        for (let i = 0; i < 2; i++) {
            const ly = tqY + (i === 0 ? -0.048 : 0.034) * S;
            const loop = makeMesh(`tourniquet_elastic_loop_${i + 1}`, loopGeo, matWebbing);
            loop.position.set(tqX + 0.010 * S, ly, 0);
            animGroup.add(loop);
        }
        loopGeo.dispose();
    }

    // 6. Right Flank (+X): Trauma Shears & Luminous Tactical Chem-Light
    if (hasChemLightAndShears) {
        const rightX = L.bodyW * 0.5;

        // Elastic side keeper band
        const keeperGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.098 * S, 0.009 * S, 1, 2.3);
        const keeper = makeMesh('side_utility_keeper', keeperGeo, matWebbing);
        keeper.position.set(rightX + 0.016 * S, L.bodyH * 0.44, 0);
        animGroup.add(keeper);
        keeperGeo.dispose();

        // Trauma shears tucked at -Z side of right flank
        const shearZ = -0.024 * S;
        const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.135 * S, 0.022 * S, 0.003 * S, 1, 2.4));
        const blades = markNamedPart(makeMesh('trauma_shears_blades', bladeGeo, matSteel));
        blades.position.set(rightX + 0.018 * S, L.bodyH * 0.44, shearZ);
        animGroup.add(blades);
        bladeGeo.dispose();

        const pivotBoltGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const pivotBolt = makeMesh('trauma_shears_bolt', pivotBoltGeo, matMetal);
        pivotBolt.position.set(rightX + 0.024 * S, L.bodyH * 0.58, shearZ);
        animGroup.add(pivotBolt);
        pivotBoltGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0058 * S, 8, 16);
        for (const [hi, dy, dz, sc] of [[1, 0.042, -0.016, 1.0], [2, 0.056, 0.016, 1.18]]) {
            const hRing = makeMesh(`trauma_shears_handle_${hi}`, ringGeo, matRubber);
            hRing.position.set(rightX + 0.019 * S, L.bodyH * 0.62 + dy * S, shearZ + dz * S);
            hRing.rotation.y = Math.PI * 0.5;
            hRing.scale.set(sc, 1.0, 1.0);
            animGroup.add(hRing);
        }
        ringGeo.dispose();

        // Chem-light glow stick clipped at +Z side of right flank with core_pivot
        const chemX = rightX + 0.022 * S;
        const chemY = L.bodyH * 0.48;
        const chemZ = 0.026 * S;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [chemX, chemY, chemZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        });

        const chemShellGeo = makeLatheProfile([
            [0, -L.chemLen * 0.5], [L.rChem, -L.chemLen * 0.5],
            [L.rChem, L.chemLen * 0.5], [0, L.chemLen * 0.5]
        ], 14);
        corePivot.add(markNamedPart(makeMesh('chemlight_outer_tube', chemShellGeo, matChemShell, false)));
        chemShellGeo.dispose();

        const chemCoreGeo = makeLatheProfile([
            [0, -L.chemLen * 0.40], [L.rChem * 0.72, -L.chemLen * 0.40],
            [L.rChem * 0.72, L.chemLen * 0.40], [0, L.chemLen * 0.40]
        ], 12);
        corePivot.add(markNamedPart(makeMesh('chemlight_inner_core', chemCoreGeo, matChemCore, false)));
        chemCoreGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rChem * 1.12, 0], [L.rChem * 1.12, 0.018 * S],
            [L.rChem * 0.85, 0.026 * S], [0, 0.026 * S]
        ], 12));
        const topCap = makeMesh('chemlight_cap_top', capGeo, matRubber);
        topCap.position.set(0, L.chemLen * 0.44, 0);
        corePivot.add(topCap);

        const botCap = makeMesh('chemlight_cap_bot', capGeo, matRubber);
        botCap.position.set(0, -L.chemLen * 0.44, 0);
        botCap.rotation.x = Math.PI;
        corePivot.add(botCap);
        capGeo.dispose();

        const hookGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 12);
        const hook = makeMesh('chemlight_lanyard_hook', hookGeo, matRubber);
        hook.position.set(0, L.chemLen * 0.44 + 0.032 * S, 0);
        corePivot.add(hook);
        hookGeo.dispose();
    }

    // 7. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trauma_pouch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}