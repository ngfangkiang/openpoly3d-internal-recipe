// Asset: tactical_red_dot_sight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_red_dot_sight',
    name: 'Tactical Red Dot Sight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic_attachment', 'illuminated_reticle'],
    sceneTags: ['optic', 'red_dot', 'tactical', 'sight', 'attachment', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'fde_tan', 'od_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riserHeight: { type: 'number', group: 'proportion', default: 0.085, min: 0.045, max: 0.135, step: 0.015 },
        housingStyle: { type: 'select', group: 'structure', default: 'enclosed_hood', options: ['enclosed_hood', 'open_reflex'] },
        hasLensCovers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Holo Red Dot', values: { colorway: 'matte_black', accentColor: '', riserHeight: 0.085, housingStyle: 'enclosed_hood', hasLensCovers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Profile Micro Reflex', values: { colorway: 'matte_black', accentColor: '#FF2E3B', riserHeight: 0.045, housingStyle: 'open_reflex', hasLensCovers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Rise NVG Optic', values: { colorway: 'fde_tan', accentColor: '#FF5E1A', riserHeight: 0.135, housingStyle: 'enclosed_hood', hasLensCovers: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night-Vision Green Dot', values: { colorway: 'od_green', accentColor: '#00FF66', riserHeight: 0.100, housingStyle: 'enclosed_hood', hasLensCovers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Open Reflex', values: { colorway: 'fde_tan', accentColor: '#FFB300', riserHeight: 0.060, housingStyle: 'open_reflex', hasLensCovers: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'holo_magnifier_3x', 'tactical_laser_module', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_green'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riserHeight = clamp(options.riserHeight, 0.045, 0.135, 0.085);
    const housingStyle = pick(options.housingStyle, ['enclosed_hood', 'open_reflex'], 'enclosed_hood');
    const hasLensCovers = options.hasLensCovers !== undefined ? Boolean(options.hasLensCovers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, riserHeight, housingStyle, hasLensCovers, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags });

    const PALETTES = {
        matte_black: { body: '#363C45', mount: '#272C33', steel: '#8B96A4', knurl: '#1E2228', glass: '#7CC6EB', reticle: '#FF2E3B' },
        fde_tan: { body: '#A48763', mount: '#6B5842', steel: '#6F7782', knurl: '#2B2825', glass: '#7CC6EB', reticle: '#FF3B2E' },
        od_green: { body: '#4F5D46', mount: '#343D30', steel: '#7D8792', knurl: '#222621', glass: '#7CD4C8', reticle: '#00FF66' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;
    const reticleHex = resolveHex(accentColor, pal.reticle);

    const clampH = 0.048 * S;
    const riserH = riserHeight * S;
    const deckH = 0.026 * S;
    const trayH = 0.054 * S;
    const deckY = clampH + riserH;
    const trayBaseY = deckY + deckH * 0.5;
    const windowH = (housingStyle === 'enclosed_hood' ? 0.165 : 0.145) * S;
    const windowW = (housingStyle === 'enclosed_hood' ? 0.168 : 0.176) * S;
    const hoodWall = 0.026 * S;
    const hoodD = (housingStyle === 'enclosed_hood' ? 0.305 : 0.115) * S;
    const opticCenterY = trayBaseY + trayH + windowH * 0.5 + 0.008 * S;

    const L = strictLayout({
        S,
        clampW: 0.156 * S,
        clampH,
        clampD: 0.255 * S,
        riserW: 0.132 * S,
        riserH,
        riserD: 0.215 * S,
        deckY,
        deckH,
        deckW: 0.188 * S,
        deckD: 0.335 * S,
        trayBaseY,
        trayH,
        trayW: 0.194 * S,
        trayD: 0.355 * S,
        windowW,
        windowH,
        hoodWall,
        hoodW: windowW + hoodWall * 2,
        hoodH: windowH + hoodWall * 2,
        hoodD,
        opticCenterY,
        rTurret: 0.024 * S,
        rDial: 0.042 * S,
        rBolt: 0.011 * S,
        rDot: 0.009 * S
    });

    const matBody = makeMat('mat_optic_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matMount = makeMat('mat_optic_mount', 'secondary_trim', { color: pal.mount, roughness: 0.72, metalness: 0.08, microKind: 'rubber' });
    const matSteel = makeMat('mat_optic_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matKnurl = makeMat('mat_optic_knurl', 'secondary_trim', { color: pal.knurl, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip' });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', { color: pal.glass, roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false });
    const matReticle = makeMat('mat_optic_reticle', 'emissive_core', {
        color: reticleHex, roughness: 0.10, metalness: 0.08,
        emissive: reticleHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: reticleHex, dayEmissiveIntensity: 0.95,
        nightEmissive: reticleHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        const r = rHex(applied.accentColor, p.reticle);
        if (matByName.mat_optic_body) matByName.mat_optic_body.color.set(p.body);
        if (matByName.mat_optic_mount) matByName.mat_optic_mount.color.set(p.mount);
        if (matByName.mat_optic_steel) matByName.mat_optic_steel.color.set(p.steel);
        if (matByName.mat_optic_knurl) matByName.mat_optic_knurl.color.set(p.knurl);
        if (matByName.mat_optic_reticle) {
            matByName.mat_optic_reticle.color.set(r);
            setDayEmissive(matByName.mat_optic_reticle, r, 0.95);
            setNightEmissive(matByName.mat_optic_reticle, r, 1.85);
        }
    });

    // 1. Picatinny Rail Clamp Base & Cross-Bolts
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW, L.clampH, L.clampD, 0.008 * S, 2, 2.5));
    const clampMesh = markNamedPart(makeMesh('optic_rail_clamp', clampGeo, matMount));
    clampMesh.position.set(0, L.clampH * 0.5, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.86, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.4));
        const lug = makeMesh(`optic_recoil_lug_${sz > 0 ? 'f' : 'r'}`, lugGeo, matSteel);
        lug.position.set(0, 0.007 * S, sz * (L.clampD * 0.28));
        animGroup.add(lug);
        lugGeo.dispose();

        const nutGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rBolt * 1.35, -0.012 * S], [L.rBolt * 1.45, 0.0],
            [L.rBolt * 1.35, 0.014 * S], [0, 0.014 * S]
        ], 6);
        const nutR = makeMesh(`optic_clamp_nut_${sz > 0 ? 'f' : 'r'}`, nutGeo, matSteel);
        nutR.rotation.z = -Math.PI * 0.5;
        nutR.position.set(L.clampW * 0.5 + 0.004 * S, L.clampH * 0.52, sz * (L.clampD * 0.28));
        animGroup.add(nutR);
        nutGeo.dispose();
    }

    // Quick-Detach (QD) Throw Lever on right flank (-X)
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [-L.clampW * 0.5 - 0.006 * S, L.clampH * 0.52, L.clampD * 0.24], {
        role: 'latch_lever', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    }));
    const qdHost = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, 0.08, 0] });
    const qdArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, -0.014 * S], [0.014 * S, 0.014 * S], [-0.115 * S, 0.012 * S],
        [-0.132 * S, 0.018 * S], [-0.138 * S, 0.0], [-0.132 * S, -0.018 * S], [-0.115 * S, -0.012 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const qdArm = makeMesh('optic_qd_lever_arm', qdArmGeo, matSteel);
    qdArm.position.set(-0.006 * S, 0, 0);
    qdHost.add(qdArm);
    qdArmGeo.dispose();

    const qdPinGeo = makeLatheProfile([[0, -0.022 * S], [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 10);
    qdHost.add(makeMesh('optic_qd_lever_pin', qdPinGeo, matKnurl));
    qdPinGeo.dispose();

    // 2. Skeletonized Cantilevered Riser & Mounting Deck
    const rHalfD = L.riserD * 0.5;
    const riserShape = [
        [-rHalfD, -0.008 * S], [rHalfD, -0.008 * S],
        [rHalfD + 0.022 * S, L.riserH + 0.008 * S], [-rHalfD + 0.014 * S, L.riserH + 0.008 * S]
    ];
    const riserOpts = { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 };
    if (L.riserH >= 0.068 * S) {
        const cutY0 = L.riserH * 0.24;
        const cutY1 = L.riserH * 0.76;
        riserOpts.holes = [[
            [-rHalfD * 0.46, cutY0], [rHalfD * 0.50, cutY0],
            [rHalfD * 0.56, cutY1], [-rHalfD * 0.38, cutY1]
        ]];
    }
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserShape, L.riserW, 0.007 * S, riserOpts));
    const riserMesh = markNamedPart(makeMesh('optic_riser_pedestal', riserGeo, matMount));
    riserMesh.position.set(0, L.clampH, 0);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.006 * S, 2, 2.5));
    const deckMesh = markNamedPart(makeMesh('optic_mount_deck', deckGeo, matSteel));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.35, 0.012 * S);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    // 3. Lower Electronics Tray & Recessed Side Bays
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.012 * S, 2, 2.45));
    const trayMesh = markNamedPart(makeMesh('optic_electronics_tray', trayGeo, matBody));
    trayMesh.position.set(0, L.trayBaseY + L.trayH * 0.5, 0.012 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const sideBayGeoL = makeRecessedPanel(0.018 * S, L.trayH * 0.60, L.trayD * 0.58, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('optic_tray_bay_l', sideBayGeoL, matMount);
    sideBayL.position.set(L.trayW * 0.5 + 0.003 * S, L.trayBaseY + L.trayH * 0.52, -0.005 * S);
    animGroup.add(sideBayL);
    sideBayGeoL.dispose();

    const sideBayGeoR = makeRecessedPanel(0.018 * S, L.trayH * 0.60, L.trayD * 0.58, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('optic_tray_bay_r', sideBayGeoR, matMount);
    sideBayR.position.set(-L.trayW * 0.5 - 0.003 * S, L.trayBaseY + L.trayH * 0.52, -0.005 * S);
    animGroup.add(sideBayR);
    sideBayGeoR.dispose();

    const specDecalMat = makeCanvasDecal('mat_optic_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E5ECF4';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('RDS-4X PRO', 24, 58, w - 48);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('2 MOA · NVG · IP68', 24, 102, w - 48);
    }, { width: 384, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('optic_spec_decal_r', trayMesh, specDecalMat, [L.trayD * 0.44, L.trayH * 0.46], {
        face: '-x', surfaceOffset: 0.013 * S, offsetUV: [-0.01 * S, 0], parent: animGroup
    });

    // 4. Primary Optic Housing (Enclosed Armored Hood vs Open Reflex Frame)
    const hwOut = L.hoodW * 0.5;
    const hhOut = L.hoodH * 0.5;
    const hwIn = L.windowW * 0.5;
    const hhIn = L.windowH * 0.5;
    const cCham = 0.028 * S;
    const iCham = 0.020 * S;

    const outerHoodPts = [
        [-hwOut + cCham, -hhOut], [hwOut - cCham, -hhOut],
        [hwOut, -hhOut + cCham], [hwOut, hhOut - cCham],
        [hwOut - cCham, hhOut], [-hwOut + cCham, hhOut],
        [-hwOut, hhOut - cCham], [-hwOut, -hhOut + cCham]
    ];
    const innerWinPts = [
        [-hwIn + iCham, -hhIn], [hwIn - iCham, -hhIn],
        [hwIn, -hhIn + iCham], [hwIn, hhIn - iCham],
        [hwIn - iCham, hhIn], [-hwIn + iCham, hhIn],
        [-hwIn, hhIn - iCham], [-hwIn, -hhIn + iCham]
    ];

    const hoodZCenter = housingStyle === 'enclosed_hood' ? 0.012 * S : 0.072 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerHoodPts, L.hoodD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [innerWinPts]
    }), 0.12);
    const hoodMesh = markNamedPart(makeMesh('optic_main_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, L.opticCenterY, hoodZCenter);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Inner Matte-Black Anti-Glare Liner Collar
    const linerOutPts = outerHoodPts.map(([x, y]) => [x * 0.90, y * 0.90]);
    const linerInPts = innerWinPts.map(([x, y]) => [x * 0.94, y * 0.94]);
    const linerGeo = makeBeveledExtrude(linerOutPts, L.hoodD + 0.014 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [linerInPts]
    });
    const linerMesh = makeMesh('optic_inner_liner', linerGeo, matKnurl);
    linerMesh.position.set(0, L.opticCenterY, hoodZCenter);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    if (housingStyle === 'enclosed_hood') {
        // Armored Side Roll-Cage Straps & Corner Torx Bolts
        for (const sx of [-1, 1]) {
            const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.hoodH * 0.66, L.hoodD * 0.72, 0.005 * S, 2, 2.5));
            const strap = makeMesh(`optic_armor_cheek_${sx > 0 ? 'l' : 'r'}`, strapGeo, matMount);
            strap.position.set(sx * (hwOut + 0.004 * S), L.opticCenterY, hoodZCenter);
            animGroup.add(strap);
            strapGeo.dispose();

            for (const sz of [-1, 1]) {
                const boltGeo = makeLatheProfile([[0, -0.006 * S], [L.rBolt, -0.006 * S], [L.rBolt, 0.008 * S], [0, 0.010 * S]], 6);
                const bolt = makeMesh(`optic_hood_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
                bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                bolt.position.set(sx * (hwOut + 0.010 * S), L.opticCenterY - L.hoodH * 0.22, hoodZCenter + sz * (L.hoodD * 0.26));
                animGroup.add(bolt);
                boltGeo.dispose();
            }
        }
        // Front & Rear Tinted Optical Lenses
        const lensGeo = makeRoundedBox(L.windowW * 0.96, L.windowH * 0.96, 0.010 * S, 0.016 * S, 2, 2.5);
        const frontLens = markNamedPart(makeMesh('optic_front_lens', lensGeo, matGlass, false));
        frontLens.position.set(0, L.opticCenterY, hoodZCenter + L.hoodD * 0.36);
        animGroup.add(frontLens);

        const rearLens = markNamedPart(makeMesh('optic_rear_lens', lensGeo, matGlass, false));
        rearLens.position.set(0, L.opticCenterY, hoodZCenter - L.hoodD * 0.36);
        animGroup.add(rearLens);
        lensGeo.dispose();
    } else {
        // Open Reflex Swept Side Buttresses & Exposed LED Projector Emitter
        for (const sx of [-1, 1]) {
            const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.025 * S, 0], [0.025 * S, L.hoodH * 0.68],
                [-0.085 * S, L.hoodH * 0.22], [-0.145 * S, 0.018 * S], [-0.145 * S, 0]
            ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
            const buttress = makeMesh(`optic_reflex_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matMount);
            buttress.position.set(sx * (hwOut - 0.014 * S), L.trayBaseY + L.trayH - 0.008 * S, hoodZCenter - L.hoodD * 0.42);
            animGroup.add(buttress);
            buttressGeo.dispose();
        }
        const lensGeo = makeRoundedBox(L.windowW * 0.96, L.windowH * 0.96, 0.010 * S, 0.016 * S, 2, 2.5);
        const reflexLens = markNamedPart(makeMesh('optic_reflex_lens', lensGeo, matGlass, false));
        reflexLens.position.set(0, L.opticCenterY, hoodZCenter);
        animGroup.add(reflexLens);
        lensGeo.dispose();

        const emitterPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.058 * S, 0.008 * S, 2, 2.4));
        const emitterPod = markNamedPart(makeMesh('optic_led_emitter_pod', emitterPodGeo, matMount));
        emitterPod.position.set(0, L.trayBaseY + L.trayH + 0.014 * S, -0.072 * S);
        animGroup.add(emitterPod);
        emitterPodGeo.dispose();

        const diodeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const diode = makeMesh('optic_led_diode', diodeGeo, matReticle, false);
        diode.position.set(0, L.trayBaseY + L.trayH + 0.026 * S, -0.046 * S);
        animGroup.add(diode);
        diodeGeo.dispose();
    }

    // 5. Suspended Holographic Red Dot & 65 MOA Reticle (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.opticCenterY, hoodZCenter], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dotGeo = makeFaceted(new THREE.OctahedronGeometry(L.rDot, 1));
    const dotMesh = makeMesh('optic_reticle_dot', dotGeo, matReticle, false);
    dotMesh.userData.allowFloat = true;
    corePivot.add(dotMesh);
    dotGeo.dispose();

    const ringR = Math.min(L.windowW, L.windowH) * 0.25;
    const ringGeo = new THREE.TorusGeometry(ringR, 0.0032 * S, 6, 20);
    const ringMesh = makeMesh('optic_reticle_ring', ringGeo, matReticle, false);
    ringMesh.userData.allowFloat = true;
    corePivot.add(ringMesh);
    ringGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const tickGeo = makeRoundedBox(0.005 * S, 0.018 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
        const tick = makeMesh(`optic_reticle_tick_${i + 1}`, tickGeo, matReticle, false);
        tick.position.set(Math.sin(ang) * (ringR + 0.007 * S), Math.cos(ang) * (ringR + 0.007 * S), 0);
        tick.rotation.z = -ang;
        tick.userData.allowFloat = true;
        corePivot.add(tick);
        tickGeo.dispose();
    }

    // 6. Elevation Turret (+Y), Windage Turret (-X) & Rotary Brightness Dial (+X)
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rTurret * 1.18, -0.008 * S], [L.rTurret * 1.18, 0.010 * S],
        [L.rTurret * 0.96, 0.012 * S], [L.rTurret * 0.96, 0.032 * S], [L.rTurret * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 14));
    const turretY = housingStyle === 'enclosed_hood' ? L.opticCenterY + hhOut - 0.002 * S : L.trayBaseY + L.trayH - 0.002 * S;
    const turretZ = housingStyle === 'enclosed_hood' ? hoodZCenter + 0.015 * S : -0.018 * S;
    const elevTurret = markNamedPart(makeMesh('optic_elevation_turret', turretGeo, matSteel));
    elevTurret.position.set(0, turretY, turretZ);
    animGroup.add(elevTurret);

    const windTurret = markNamedPart(makeMesh('optic_windage_turret', turretGeo, matSteel));
    windTurret.rotation.z = Math.PI * 0.5;
    windTurret.position.set(-(housingStyle === 'enclosed_hood' ? hwOut + 0.006 * S : L.trayW * 0.5 - 0.002 * S),
        housingStyle === 'enclosed_hood' ? L.opticCenterY + 0.012 * S : L.trayBaseY + L.trayH * 0.62, turretZ);
    animGroup.add(windTurret);
    turretGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_optic_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('1/2 MOA', w * 0.5, h * 0.48, w * 0.72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('▲ UP', w * 0.5, h * 0.74, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('optic_elev_decal', elevTurret, dialDecalMat, [L.rTurret * 1.55, L.rTurret * 1.55], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Left-Flank Rotary Brightness & Battery Drum (+X)
    const dialX = housingStyle === 'enclosed_hood' ? hwOut + 0.008 * S : L.trayW * 0.5 + 0.002 * S;
    const dialY = housingStyle === 'enclosed_hood' ? L.opticCenterY - 0.012 * S : L.trayBaseY + L.trayH * 0.55;
    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialX, dialY, hoodZCenter - 0.015 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rDial, -0.010 * S], [L.rDial, 0.018 * S],
        [L.rDial * 0.90, 0.024 * S], [L.rDial * 0.90, 0.044 * S], [L.rDial * 0.80, 0.048 * S], [0, 0.048 * S]
    ], 16));
    const dialMesh = makeMesh('optic_brightness_dial', dialGeo, matKnurl);
    dialMesh.rotation.z = -Math.PI * 0.5;
    dialPivot.add(dialMesh);
    dialGeo.dispose();

    const rheoDecalMat = makeCanvasDecal('mat_optic_rheostat_cap', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5ECF4';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CR2032', w * 0.5, h * 0.45, w * 0.72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('NV · 1-8', w * 0.5, h * 0.72, w * 0.70);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('optic_dial_cap_decal', dialMesh, rheoDecalMat, [L.rDial * 1.48, L.rDial * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialPivot
    });

    const ledPipGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const ledPip = makeMesh('optic_power_led_pip', ledPipGeo, matReticle, false);
    ledPip.position.set(0.016 * S, L.rDial * 0.98, 0.014 * S);
    dialPivot.add(ledPip);
    ledPipGeo.dispose();

    // 7. Rear Tactile Control Pad (-Z back_34 detail)
    const rearPadGeo = makeRecessedPanel(L.trayW * 0.66, L.trayH * 0.62, 0.016 * S, 0.005 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
    const rearPad = markNamedPart(makeMesh('optic_rear_control_pad', rearPadGeo, matKnurl));
    rearPad.position.set(0, L.trayBaseY + L.trayH * 0.52, 0.012 * S - L.trayD * 0.5 - 0.003 * S);
    animGroup.add(rearPad);
    rearPadGeo.dispose();

    for (const [bi, bx] of [[-0.030, 'minus'], [0.0, 'nv'], [0.030, 'plus']].map(([x, n]) => [n, x])) {
        const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5));
        const btn = makeMesh(`optic_rear_btn_${bi}`, btnGeo, bi === 'nv' ? matSteel : matMount);
        btn.position.set(bx * S, L.trayBaseY + L.trayH * 0.52, 0.012 * S - L.trayD * 0.5 - 0.009 * S);
        animGroup.add(btn);
        btnGeo.dispose();
    }

    // 8. Optional Flip-Up Lens Covers & Front Anti-Reflection Sunshade Collar
    if (hasLensCovers) {
        const frontZ = hoodZCenter + L.hoodD * 0.5;
        const rearZ = hoodZCenter - L.hoodD * 0.5;

        const shadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            outerHoodPts.map(([x, y]) => [x * 0.96, y * 0.96]),
            0.034 * S, 0.006 * S,
            { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [innerWinPts] }
        ));
        const shadeMesh = markNamedPart(makeMesh('optic_front_sunshade', shadeGeo, matMount));
        shadeMesh.position.set(0, L.opticCenterY, frontZ + 0.012 * S);
        animGroup.add(shadeMesh);
        shadeGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.94, L.hoodH * 0.94, 0.018 * S, 0.014 * S, 2, 2.5));
        const hingeGeo = makeLatheProfile([[0, -0.036 * S], [0.012 * S, -0.036 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]], 10);

        const covFPivot = markNamedPart(mountPivotAtLocal('cover_front_pivot', animGroup, [0, L.opticCenterY + hhOut + 0.004 * S, frontZ + 0.026 * S], {
            role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }
        }));
        const covFHost = makeOffsetGroup(covFPivot, 'cover_front_offset', { rot: [-1.92, 0, 0] });
        const hingeF = makeMesh('optic_cover_front_hinge', hingeGeo, matSteel);
        hingeF.rotation.z = Math.PI * 0.5;
        covFHost.add(hingeF);
        const capF = makeMesh('optic_cover_front_cap', capGeo, matKnurl);
        capF.position.set(0, -hhOut * 0.96, 0.004 * S);
        covFHost.add(capF);

        const covRPivot = markNamedPart(mountPivotAtLocal('cover_rear_pivot', animGroup, [0, L.opticCenterY + hhOut + 0.004 * S, rearZ - 0.004 * S], {
            role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 125] }
        }));
        const covRHost = makeOffsetGroup(covRPivot, 'cover_rear_offset', { rot: [1.96, 0, 0] });
        const hingeR = makeMesh('optic_cover_rear_hinge', hingeGeo, matSteel);
        hingeR.rotation.z = Math.PI * 0.5;
        covRHost.add(hingeR);
        const capR = makeMesh('optic_cover_rear_cap', capGeo, matKnurl);
        capR.position.set(0, -hhOut * 0.96, -0.004 * S);
        covRHost.add(capR);

        capGeo.dispose();
        hingeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.opticCenterY, hoodZCenter], [0, 0, 0], { provides: 'pickup' });
    addSocket('rail_mount', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_optic_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}