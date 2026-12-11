// Asset: tactical_med_pouch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical IFAK field med pouch pickup with MOLLE webbing, 3D cross patch, stencil decal & optional tourniquet/chem-light kit.

export const meta = {
    id: 'tactical_med_pouch',
    name: 'Tactical Med Pouch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit', 'tactical_gear'],
    sceneTags: ['tactical', 'medkit', 'pouch', 'ifak', 'first_aid', 'loot', 'pickup', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'rescue_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouchThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasTourniquetAndShears: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger IFAK', values: { colorway: 'ranger_olive', accentColor: '', pouchThickness: 1.0, hasTourniquetAndShears: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Field Pouch', values: { colorway: 'coyote_tan', accentColor: '', pouchThickness: 0.82, hasTourniquetAndShears: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Trauma Kit', values: { colorway: 'rescue_red', accentColor: '', pouchThickness: 1.22, hasTourniquetAndShears: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Ops Beacon', values: { colorway: 'ranger_olive', accentColor: '#00E5FF', pouchThickness: 1.05, hasTourniquetAndShears: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Pack', values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', pouchThickness: 0.95, hasTourniquetAndShears: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_radio_handset', 'combat_stim_injector', 'kevlar_supply_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'rescue_red'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouchThickness = clamp(options.pouchThickness, 0.80, 1.25, 1.0);
    const hasTourniquetAndShears = options.hasTourniquetAndShears !== undefined ? Boolean(options.hasTourniquetAndShears) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pouchThickness, hasTourniquetAndShears, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ranger_olive: { body: '#455A43', trim: '#2E3A2D', patchBg: '#2A302C', cross: '#D63B42', hardware: '#4A525C', rubber: '#262B30', glow: '#38F28A' },
        coyote_tan: { body: '#9E825E', trim: '#6B563E', patchBg: '#3D342B', cross: '#C93B4B', hardware: '#464C54', rubber: '#2B2825', glow: '#FF9E2C' },
        rescue_red: { body: '#B8343E', trim: '#6E2228', patchBg: '#2E333B', cross: '#F4F7FA', hardware: '#B8C4D0', rubber: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pouchThickness,
        hasTourniquetAndShears,
        basePadH: 0.026 * S,
        bodyW: 0.275 * S,
        bodyH: 0.345 * S,
        bodyD: 0.152 * S * pouchThickness,
        rCorner: 0.026 * S,
        frontPocketW: 0.228 * S,
        frontPocketH: 0.148 * S,
        frontPocketD: 0.042 * S * pouchThickness,
        flapH: 0.056 * S,
        flapOverhangZ: 0.024 * S,
        strapW: 0.028 * S,
        strapT: 0.008 * S,
        handleLiftY: 0.048 * S,
        rZip: 0.0085 * S,
        rSnap: 0.0085 * S,
        rChem: 0.014 * S,
        rRod: 0.0065 * S
    });

    const bodyCenterY = L.basePadH + L.bodyH * 0.5 - 0.008 * S;
    const bodyTopY = bodyCenterY + L.bodyH * 0.5;
    const frontZ = L.bodyD * 0.5;
    const backZ = -L.bodyD * 0.5;

    const matBody = makeMat('mat_pouch_body', 'primary_surface', {
        color: pal.body, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pouch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'cloth'
    });
    const matPatchBg = makeMat('mat_pouch_patch_bg', 'cloth_accent', {
        color: pal.patchBg, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matCross = makeMat('mat_pouch_cross', 'cloth_accent', {
        color: pal.cross, roughness: 0.44, metalness: 0.04
    });
    const matHardware = makeMat('mat_pouch_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_pouch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pouch_glass', 'glass_clear', {
        color: '#DCF6FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_pouch_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalStencilMat = makeCanvasDecal('mat_pouch_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 30, 0.86)';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = '#E6ECEF';
        ctx.lineWidth = 8;
        ctx.strokeRect(22, 26, w - 44, h - 52);
        ctx.fillStyle = '#E6ECEF';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK // 01', w * 0.5, h * 0.42, w - 76);
        ctx.fillStyle = '#D63B42';
        ctx.fillRect(58, h * 0.66, w - 116, 12);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('TRAUMA MED-KIT', w * 0.5, h * 0.80, w - 84);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pouch_body) matByName.mat_pouch_body.color.set(p.body);
        if (matByName.mat_pouch_trim) matByName.mat_pouch_trim.color.set(p.trim);
        if (matByName.mat_pouch_patch_bg) matByName.mat_pouch_patch_bg.color.set(p.patchBg);
        if (matByName.mat_pouch_cross) matByName.mat_pouch_cross.color.set(p.cross);
        if (matByName.mat_pouch_hardware) matByName.mat_pouch_hardware.color.set(p.hardware);
        if (matByName.mat_pouch_rubber) matByName.mat_pouch_rubber.color.set(p.rubber);
        if (matByName.mat_pouch_emissive) {
            matByName.mat_pouch_emissive.color.set(g);
            setDayEmissive(matByName.mat_pouch_emissive, g, 0.30);
            setNightEmissive(matByName.mat_pouch_emissive, g, 1.45);
        }
    });

    // Primary massing: reinforced rubberized base skid + plump Cordura pack + top flap + lower pocket
    const baseGeo = makeRoundedBox(L.bodyW * 1.02, L.basePadH, L.bodyD * 1.03, 0.011 * S, 2, 2.4);
    const baseMesh = makeMesh('pouch_base_bumper', baseGeo, matRubber);
    baseMesh.position.set(0, L.basePadH * 0.5, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    const mainGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, L.rCorner, 2, 2.35, 0.96);
    const mainMesh = makeMesh('pouch_main_body', mainGeo, matBody);
    mainMesh.position.set(0, bodyCenterY, 0);
    animGroup.add(markNamedPart(mainMesh));
    mainGeo.dispose();

    const flapGeo = makeRoundedBox(L.bodyW * 0.92, L.flapH, L.bodyD * 0.98 + L.flapOverhangZ, 0.016 * S, 2, 2.35);
    const flapMesh = makeMesh('pouch_top_flap', flapGeo, matTrim);
    flapMesh.position.set(0, bodyTopY - L.flapH * 0.22, L.flapOverhangZ * 0.35);
    animGroup.add(markNamedPart(flapMesh));
    flapGeo.dispose();

    const pocketGeo = makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.014 * S, 2, 2.35);
    const pocketMesh = makeMesh('pouch_front_pocket', pocketGeo, matBody);
    const pocketCenterY = L.basePadH + L.frontPocketH * 0.5 + 0.022 * S;
    pocketMesh.position.set(0, pocketCenterY, frontZ + L.frontPocketD * 0.32);
    animGroup.add(markNamedPart(pocketMesh));
    pocketGeo.dispose();

    mountSurfaceDecal('decal_ifak_stencil', pocketMesh, decalStencilMat, [L.frontPocketW * 0.72, L.frontPocketH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Clamshell perimeter zipper track & twin pull tabs
    const zipPts = [
        [-L.bodyW * 0.49, L.basePadH + 0.04 * S, 0.008 * S],
        [-L.bodyW * 0.505, bodyCenterY, 0.008 * S],
        [-L.bodyW * 0.48, bodyTopY - 0.016 * S, 0.008 * S],
        [0, bodyTopY + 0.004 * S, 0.008 * S],
        [L.bodyW * 0.48, bodyTopY - 0.016 * S, 0.008 * S],
        [L.bodyW * 0.505, bodyCenterY, 0.008 * S],
        [L.bodyW * 0.49, L.basePadH + 0.04 * S, 0.008 * S]
    ];
    const zipGeo = makeTaperedTube(zipPts, L.rZip, 18, 6, { profile: 'strap', aspect: 1.5 });
    animGroup.add(makeMesh('pouch_zipper_track', zipGeo, matRubber));
    zipGeo.dispose();

    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const slider = makeMesh(`pouch_zipper_slider_${tag}`, sliderGeo, matHardware);
        slider.position.set(sx * L.bodyW * 0.24, bodyTopY + 0.014 * S, 0.012 * S);
        animGroup.add(slider);
        const loopPts = [
            [sx * L.bodyW * 0.24, bodyTopY + 0.018 * S, 0.014 * S],
            [sx * (L.bodyW * 0.24 + 0.016 * S), bodyTopY + 0.030 * S, 0.028 * S],
            [sx * (L.bodyW * 0.24 + 0.004 * S), bodyTopY + 0.016 * S, 0.036 * S]
        ];
        const pullGeo = makeTaperedTube(loopPts, 0.0038 * S, 8, 5, { profile: 'round' });
        animGroup.add(makeMesh(`pouch_zipper_pull_${tag}`, pullGeo, matCross));
        pullGeo.dispose();
    }
    sliderGeo.dispose();

    // Upper-front Velcro field + bold 3D medical cross emblem
    const patchY = bodyTopY - L.flapH - 0.056 * S;
    const patchW = L.bodyW * 0.50;
    const patchH = 0.098 * S;
    const patchT = 0.012 * S;
    const patchGeo = makeRoundedBox(patchW, patchH, patchT, 0.006 * S, 1, 2.5);
    const patchMesh = makeMesh('pouch_velcro_panel', patchGeo, matPatchBg);
    patchMesh.position.set(0, patchY, frontZ + patchT * 0.35);
    animGroup.add(markNamedPart(patchMesh));
    patchGeo.dispose();

    const crossArmL = 0.068 * S;
    const crossArmW = 0.022 * S;
    const crossT = 0.011 * S;
    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, crossArmL, crossT, 0.004 * S, 1, 2.5));
    const crossV = makeMesh('pouch_med_cross_v', crossVGeo, matCross);
    crossV.position.set(0, patchY, frontZ + patchT * 0.85 + crossT * 0.35);
    animGroup.add(markNamedPart(crossV));
    crossVGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmL, crossArmW, crossT * 0.94, 0.004 * S, 1, 2.5));
    const crossH = makeMesh('pouch_med_cross_h', crossHGeo, matCross);
    crossH.position.set(0, patchY, frontZ + patchT * 0.85 + crossT * 0.32);
    animGroup.add(crossH);
    crossHGeo.dispose();

    // Twin vertical compression straps & quick-release tactical buckles
    const strapGeo = makeRoundedBox(L.strapW, L.bodyH * 0.86, L.strapT, 0.003 * S, 1, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.42, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const buckleClipGeo = makeRoundedBox(L.strapW * 1.64, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const xPos = sx * L.bodyW * 0.31;
        const strap = makeMesh(`pouch_comp_strap_${tag}`, strapGeo, matTrim);
        strap.position.set(xPos, bodyCenterY + 0.010 * S, frontZ + L.strapT * 0.22);
        animGroup.add(strap);

        const buckle = makeMesh(`pouch_buckle_${tag}`, buckleGeo, matRubber);
        buckle.position.set(xPos, bodyTopY - L.flapH * 0.92, frontZ + L.flapOverhangZ * 0.62);
        animGroup.add(markNamedPart(buckle));

        const clip = makeMesh(`pouch_buckle_tab_${tag}`, buckleClipGeo, matHardware);
        clip.position.set(xPos, bodyTopY - L.flapH * 0.92, frontZ + L.flapOverhangZ * 0.68);
        animGroup.add(clip);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
    buckleClipGeo.dispose();

    // Top grab handle + twin anodized D-rings (top_down focal details)
    const handlePts = [
        [-L.bodyW * 0.25, bodyTopY + 0.006 * S, -0.006 * S],
        [-L.bodyW * 0.19, bodyTopY + L.handleLiftY, -0.006 * S],
        [0, bodyTopY + L.handleLiftY * 1.12, -0.006 * S],
        [L.bodyW * 0.19, bodyTopY + L.handleLiftY, -0.006 * S],
        [L.bodyW * 0.25, bodyTopY + 0.006 * S, -0.006 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0125 * S, 14, 8, { profile: 'strap', aspect: 0.72 });
    animGroup.add(markNamedPart(makeMesh('pouch_top_handle', handleGeo, matRubber)));
    handleGeo.dispose();

    const anchorGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    const dringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const anchor = makeMesh(`pouch_handle_anchor_${tag}`, anchorGeo, matTrim);
        anchor.position.set(sx * L.bodyW * 0.25, bodyTopY + 0.012 * S, -0.006 * S);
        animGroup.add(anchor);

        const dring = makeMesh(`pouch_dring_${tag}`, dringGeo, matHardware);
        dring.position.set(sx * L.bodyW * 0.38, bodyTopY + 0.014 * S, -0.012 * S);
        dring.rotation.y = Math.PI * 0.5;
        animGroup.add(dring);
    }
    anchorGeo.dispose();
    dringGeo.dispose();

    // Back-3/4 MOLLE / PALS webbing rows & snap-fastened attachment straps
    const molleRowGeo = makeRoundedBox(L.bodyW * 0.84, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let r = 0; r < 3; r++) {
        const rowY = L.basePadH + 0.070 * S + r * 0.078 * S;
        const row = makeMesh(`pouch_molle_row_${r + 1}`, molleRowGeo, matTrim);
        row.position.set(0, rowY, backZ - 0.003 * S);
        animGroup.add(row);
    }
    molleRowGeo.dispose();

    const molleStrapGeo = makeRoundedBox(0.030 * S, L.bodyH * 0.76, 0.012 * S, 0.004 * S, 1, 2.4);
    const snapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSnap, 0], [L.rSnap, 0.005 * S], [L.rSnap * 0.65, 0.008 * S], [0, 0.008 * S]
    ], 10));
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const xPos = sx * L.bodyW * 0.24;
        const mStrap = makeMesh(`pouch_molle_strap_${tag}`, molleStrapGeo, matBody);
        mStrap.position.set(xPos, bodyCenterY, backZ - 0.008 * S);
        animGroup.add(markNamedPart(mStrap));

        const snap = makeMesh(`pouch_molle_snap_${tag}`, snapGeo, matHardware);
        snap.rotation.x = -Math.PI * 0.5;
        snap.position.set(xPos, L.basePadH + 0.056 * S, backZ - 0.013 * S);
        animGroup.add(snap);
    }
    molleStrapGeo.dispose();
    snapGeo.dispose();

    // Left-side (+X) bio-status beacon pod with core_pivot
    const podX = L.bodyW * 0.5 + 0.006 * S;
    const podY = bodyTopY - 0.088 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.054 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    const podMesh = makeMesh('pouch_beacon_housing', podGeo, matRubber);
    podMesh.position.set(podX, podY, 0.012 * S);
    animGroup.add(markNamedPart(podMesh));
    podGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [podX + 0.011 * S, podY, 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const ledGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    corePivot.add(markNamedPart(makeMesh('pouch_beacon_led', ledGeo, matEmissive, false)));
    ledGeo.dispose();

    const lensGeo = makeRoundedBox(0.013 * S, 0.032 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const lensMesh = makeMesh('pouch_beacon_lens', lensGeo, matGlass, false);
    lensMesh.position.set(podX + 0.011 * S, podY, 0.012 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Optional asymmetric side gear: CAT tourniquet (-X) + chem-light & trauma shears (+X)
    if (hasTourniquetAndShears) {
        const tqX = -(L.bodyW * 0.5 + 0.022 * S);
        const tqY = bodyCenterY - 0.012 * S;
        const tqBodyGeo = makeRoundedBox(0.044 * S, 0.165 * S, 0.056 * S, 0.012 * S, 2, 2.35);
        const tqBody = makeMesh('pouch_tourniquet_body', tqBodyGeo, matRubber);
        tqBody.position.set(tqX, tqY, 0);
        animGroup.add(markNamedPart(tqBody));
        tqBodyGeo.dispose();

        const tqTabGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.060 * S, 0.006 * S, 1, 2.5);
        const tqTab = makeMesh('pouch_tourniquet_tip_tab', tqTabGeo, matCross);
        tqTab.position.set(tqX, tqY + 0.072 * S, 0);
        animGroup.add(tqTab);
        tqTabGeo.dispose();

        const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.072 * S], [L.rRod * 1.25, -0.072 * S], [L.rRod * 0.85, -0.052 * S],
            [L.rRod * 0.85, 0.052 * S], [L.rRod * 1.25, 0.072 * S], [0, 0.072 * S]
        ], 10));
        const rodMesh = makeMesh('pouch_tourniquet_windlass', rodGeo, matHardware);
        rodMesh.position.set(tqX - 0.024 * S, tqY, 0.008 * S);
        rodMesh.rotation.x = 0.16;
        animGroup.add(markNamedPart(rodMesh));
        rodGeo.dispose();

        const loopGeo = makeRoundedBox(0.058 * S, 0.020 * S, 0.068 * S, 0.005 * S, 1, 2.4);
        for (const [li, ly] of [-0.044, 0.036].entries()) {
            const loop = makeMesh(`pouch_tq_elastic_loop_${li + 1}`, loopGeo, matTrim);
            loop.position.set(tqX + 0.006 * S, tqY + ly * S, 0);
            animGroup.add(loop);
        }
        loopGeo.dispose();

        // Left-side (+X) chem-light stick (opaque emissive core inside FrontSide clear tube)
        const chemX = L.bodyW * 0.5 + 0.018 * S;
        const chemY = L.basePadH + 0.045 * S;
        const chemH = 0.145 * S;
        const chemOuterGeo = makeLatheProfile([
            [0, 0], [L.rChem, 0], [L.rChem, chemH], [L.rChem * 0.72, chemH + 0.012 * S], [0, chemH + 0.012 * S]
        ], 12);
        const chemOuter = makeMesh('pouch_chemlight_tube', chemOuterGeo, matGlass, false);
        chemOuter.position.set(chemX, chemY, -0.028 * S);
        animGroup.add(markNamedPart(chemOuter));
        chemOuterGeo.dispose();

        const chemCoreGeo = makeLatheProfile([
            [0, 0.012 * S], [L.rChem * 0.68, 0.012 * S], [L.rChem * 0.68, chemH - 0.012 * S], [0, chemH - 0.012 * S]
        ], 10);
        const chemCore = makeMesh('pouch_chemlight_core', chemCoreGeo, matEmissive, false);
        chemCore.position.set(chemX, chemY, -0.028 * S);
        animGroup.add(chemCore);
        chemCoreGeo.dispose();

        const chemCapGeo = makeLatheProfile([
            [0, 0], [L.rChem * 1.12, 0], [L.rChem * 1.12, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const chemCap = makeMesh('pouch_chemlight_cap', chemCapGeo, matRubber);
        chemCap.position.set(chemX, chemY - 0.004 * S, -0.028 * S);
        animGroup.add(chemCap);
        chemCapGeo.dispose();

        const chemLoopGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.4);
        const chemLoop = makeMesh('pouch_chemlight_loop', chemLoopGeo, matTrim);
        chemLoop.position.set(chemX - 0.005 * S, chemY + chemH * 0.52, -0.028 * S);
        animGroup.add(chemLoop);
        chemLoopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_med_pouch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}