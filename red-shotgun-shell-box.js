// Asset: red_shotgun_shell_box | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi 12-gauge shotgun shell ammo box with hinged tuck lid, cellular divider tray, brass-head shells, and optional spilled shells + corner guards.
// Rig: handheld_showcase (anim_root -> lid_pivot -> lid_offset) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'red_shotgun_shell_box',
    name: 'Red Shotgun Shell Box',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_container', 'openable_lid'],
    sceneTags: ['ammo', 'shotgun', 'shells', 'box', 'loot', 'pickup', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'tactical_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lidOpen: { type: 'number', group: 'state', default: 0.78, min: 0.0, max: 1.0, step: 0.05 },
        shellRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasLooseShells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic 12GA Buckshot', values: { colorway: 'classic_red', accentColor: '', lidOpen: 0.78, shellRows: 3, hasLooseShells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed 8-Pack', values: { colorway: 'classic_red', accentColor: '', lidOpen: 0.0, shellRows: 2, hasLooseShells: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Range Master 16-Pack', values: { colorway: 'classic_red', accentColor: '#E6B84C', lidOpen: 0.92, shellRows: 4, hasLooseShells: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night-Ops Tracer Box', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', lidOpen: 0.65, shellRows: 3, hasLooseShells: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Spilled Magnum Pack', values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', lidOpen: 1.0, shellRows: 2, hasLooseShells: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'pump_action_shotgun', 'red_first_aid_kit', 'brass_shell_bandolier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'tactical_olive', 'hazard_amber'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.78);
    const shellRows = clampInt(options.shellRows, 2, 4, 3);
    const hasLooseShells = options.hasLooseShells !== undefined ? Boolean(options.hasLooseShells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, lidOpen, shellRows, hasLooseShells, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'rare'
    });

    const PALETTES = {
        classic_red: { box: '#C93B4B', trim: '#EFE2C6', hull: '#D92B3A', brass: '#D4A24C', glow: '#FF9E2C', badgeBg: '#231C1E' },
        tactical_olive: { box: '#3B6348', trim: '#D8CEB6', hull: '#B8323B', brass: '#C79B4B', glow: '#00E5FF', badgeBg: '#1D2520' },
        hazard_amber: { box: '#D97B29', trim: '#FFF2D6', hull: '#C92A3E', brass: '#DFB153', glow: '#FF3B6B', badgeBg: '#241F1B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const brassHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const cols = 4;
    const L = strictLayout({
        S,
        cols,
        shellRows,
        boxW: 0.34 * S,
        boxH: 0.23 * S,
        boxD: (0.11 + shellRows * 0.068) * S,
        wallT: 0.018 * S,
        recessDepth: 0.165 * S,
        lidThick: 0.018 * S,
        flapH: 0.056 * S,
        rShell: 0.024 * S,
        rRim: 0.0275 * S,
        rPrimer: 0.0085 * S,
        shellH: 0.195 * S,
        brassH: 0.052 * S,
        pitchX: 0.068 * S,
        pitchZ: 0.064 * S,
        floorY: 0.065 * S
    });

    const matBox = makeMat('mat_box_cardboard', 'primary_surface', {
        color: pal.box, roughness: 0.78, metalness: 0.02, microKind: 'cloth', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matHull = makeMat('mat_shell_hull', 'cloth_accent', {
        color: pal.hull, roughness: 0.34, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.25
    });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
        color: brassHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPrimer = makeMat('mat_shell_primer', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_box_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPip = makeMat('mat_tactical_pip', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('decal_front_label', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 5;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = pal.box;
        ctx.fillRect(46, 46, w - 92, h * 0.30);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12 GAUGE', w * 0.5, h * 0.22, w - 120);

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('00 BUCKSHOT', w * 0.5, h * 0.56, w - 120);

        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIGH BRASS • MAGNUM', w * 0.5, h * 0.78, w - 120);
    }, { width: 512, height: 320, roughness: 0.65, metalness: 0.05, transparent: false });

    const matLidDecal = makeCanvasDecal('decal_lid_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 16;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, Math.min(w, h) * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = pal.box;
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.trim;
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', w * 0.5, h * 0.44, w * 0.36);

        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText('SHOTGUN SHELLS', w * 0.5, h * 0.80, w - 100);
    }, { width: 512, height: 384, roughness: 0.62, metalness: 0.05, transparent: false });

    const matBackDecal = makeCanvasDecal('decal_back_spec', (ctx, w, h) => {
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(16, 16, w - 32, 54);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT #12-00B • 1325 FPS', w * 0.5, 43, w - 64);

        ctx.fillStyle = pal.badgeBg;
        for (let i = 0; i < 4; i++) {
            const by = 96 + i * 38;
            ctx.fillRect(28, by, (w - 56) * (0.85 - i * 0.14), 18);
        }
        ctx.fillStyle = pal.box;
        ctx.fillRect(28, h - 48, w - 56, 22);
    }, { width: 384, height: 256, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const bHex = rHex(applied.accentColor, p.brass);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_box_cardboard) matByName.mat_box_cardboard.color.set(p.box);
        if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
        if (matByName.mat_shell_hull) matByName.mat_shell_hull.color.set(p.hull);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(bHex);
        if (matByName.mat_tactical_pip) {
            matByName.mat_tactical_pip.color.set(gHex);
            setDayEmissive(matByName.mat_tactical_pip, gHex, 0.15);
            setNightEmissive(matByName.mat_tactical_pip, gHex, 1.45);
        }
    });

    // Primary: Recessed ammo box body (cavity opens +Y)
    const bodyGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.007 * S, { upAxis: '+y' })
    );
    const boxBody = markNamedPart(makeMesh('ammo_box_body', bodyGeo, matBox));
    boxBody.position.set(0, L.boxH * 0.5, 0);
    animGroup.add(boxBody);
    bodyGeo.dispose();

    // Stepped bottom plinth skirt (avoids coplanar overlap with side walls)
    const baseSkirtGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.boxW + 0.010 * S, 0.026 * S, L.boxD + 0.010 * S, 0.006 * S, 2, 2.4)
    );
    const baseSkirt = markNamedPart(makeMesh('ammo_box_base_skirt', baseSkirtGeo, matTrim));
    baseSkirt.position.set(0, 0.013 * S, 0);
    animGroup.add(baseSkirt);
    baseSkirtGeo.dispose();

    // Side embossed grip ribs (+X and -X)
    const sideRibGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.008 * S, 0.032 * S, L.boxD * 0.72, 0.003 * S, 1, 2.3)
    );
    for (const [idx, sx] of [-1, 1].entries()) {
        const rib = makeMesh(idx === 0 ? 'ammo_box_side_rib_r' : 'ammo_box_side_rib_l', sideRibGeo, matTrim);
        rib.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.boxH * 0.52, 0);
        animGroup.add(rib);
    }
    sideRibGeo.dispose();

    // Internal cardboard cellular divider grid (staggered Y to prevent X/Z coplanar overlap)
    const innerW = L.boxW - L.wallT * 2 - 0.008 * S;
    const innerD = L.boxD - L.wallT * 2 - 0.008 * S;
    const divH = L.recessDepth * 0.62;
    const divXGeo = makeRoundedBox(0.005 * S, divH, innerD, 0.0015 * S, 1, 2.2);
    for (let c = 1; c < L.cols; c++) {
        const dx = (c - L.cols * 0.5) * L.pitchX;
        const divX = makeMesh(`tray_divider_x_${c}`, divXGeo, matTrim);
        divX.position.set(dx, L.floorY + divH * 0.5, 0);
        animGroup.add(divX);
    }
    divXGeo.dispose();

    const divZGeo = makeRoundedBox(innerW, divH - 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
    for (let r = 1; r < L.shellRows; r++) {
        const dz = (r - L.shellRows * 0.5) * L.pitchZ;
        const divZ = makeMesh(`tray_divider_z_${r}`, divZGeo, matTrim);
        divZ.position.set(0, L.floorY + (divH - 0.005 * S) * 0.5, dz);
        animGroup.add(divZ);
    }
    divZGeo.dispose();

    // Shared 12-gauge shotgun shell geometries (watertight lathe profiles)
    const hullLen = L.shellH - L.brassH;
    const shellHullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShell * 0.78, 0],
        [L.rShell * 0.94, 0.006 * S],
        [L.rShell, 0.016 * S],
        [L.rShell * 0.97, hullLen * 0.35],
        [L.rShell, hullLen * 0.55],
        [L.rShell * 0.98, hullLen],
        [0, hullLen]
    ], 12));

    const shellBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, hullLen - 0.006 * S],
        [L.rShell * 1.03, hullLen - 0.006 * S],
        [L.rShell * 1.04, L.shellH - 0.012 * S],
        [L.rRim, L.shellH - 0.009 * S],
        [L.rRim, L.shellH - 0.002 * S],
        [L.rShell * 0.88, L.shellH],
        [0, L.shellH]
    ], 12));

    const primerGeo = makeLatheProfile([
        [0, L.shellH - 0.001 * S],
        [L.rPrimer, L.shellH - 0.001 * S],
        [L.rPrimer * 0.85, L.shellH + 0.003 * S],
        [0, L.shellH + 0.003 * S]
    ], 8);

    // Pack shells upright (brass head up for gleam & instant 12-gauge readability)
    for (let r = 0; r < L.shellRows; r++) {
        for (let c = 0; c < L.cols; c++) {
            const sx = (c - (L.cols - 1) * 0.5) * L.pitchX;
            const sz = (r - (L.shellRows - 1) * 0.5) * L.pitchZ;
            const isHeroPop = r === L.shellRows - 1 && c === 1;
            const liftY = isHeroPop ? 0.014 * S : (rand() - 0.5) * 0.004 * S;
            const baseY = L.floorY + liftY;
            const tiltX = (rand() - 0.5) * 0.035;
            const tiltZ = (rand() - 0.5) * 0.035;

            const hull = makeMesh(`shell_hull_${r + 1}_${c + 1}`, shellHullGeo, matHull);
            hull.position.set(sx, baseY, sz);
            hull.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(hull);

            const brass = makeMesh(`shell_brass_${r + 1}_${c + 1}`, shellBrassGeo, matBrass);
            brass.position.set(sx, baseY, sz);
            brass.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(brass);

            const primer = makeMesh(`shell_primer_${r + 1}_${c + 1}`, primerGeo, matPrimer);
            primer.position.set(sx, baseY, sz);
            primer.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(primer);
        }
    }

    // Secondary: Articulated flip-top lid (zeroed lid_pivot -> lid_offset)
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxH, -L.boxD * 0.5], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] },
        defaultOpenRatio: lidOpen
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-lidOpen * 1.85, 0, 0] });

    const lidCapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.boxW + 0.008 * S, L.lidThick, L.boxD + 0.008 * S, 0.006 * S, 2, 2.4)
    );
    const lidCap = markNamedPart(makeMesh('ammo_lid_cap', lidCapGeo, matBox));
    lidCap.position.set(0, L.lidThick * 0.5, L.boxD * 0.5);
    lidOffset.add(lidCap);
    lidCapGeo.dispose();

    const lidFrontFlapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.boxW * 0.88, L.flapH, 0.012 * S, 0.004 * S, 2, 2.3)
    );
    const lidFrontFlap = markNamedPart(makeMesh('ammo_lid_front_flap', lidFrontFlapGeo, matTrim));
    lidFrontFlap.position.set(0, -L.flapH * 0.42, L.boxD + 0.002 * S);
    lidOffset.add(lidFrontFlap);
    lidFrontFlapGeo.dispose();

    const thumbTabGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.068 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.3)
    );
    const thumbTab = makeMesh('ammo_lid_thumb_tab', thumbTabGeo, matBrass);
    thumbTab.position.set(0, -L.flapH * 0.85, L.boxD + 0.004 * S);
    lidOffset.add(thumbTab);
    thumbTabGeo.dispose();

    const dustFlapGeo = makeRoundedBox(0.010 * S, 0.028 * S, L.boxD * 0.68, 0.003 * S, 1, 2.2);
    for (const [idx, sx] of [-1, 1].entries()) {
        const flap = makeMesh(idx === 0 ? 'ammo_lid_dust_flap_r' : 'ammo_lid_dust_flap_l', dustFlapGeo, matTrim);
        flap.position.set(sx * (L.boxW * 0.46), -0.012 * S, L.boxD * 0.5);
        lidOffset.add(flap);
    }
    dustFlapGeo.dispose();

    // Tertiary hardware: Front clasp + rivets + localized emissive status pip
    const claspGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.072 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4)
    );
    const frontClasp = markNamedPart(makeMesh('ammo_box_front_clasp', claspGeo, matBrass));
    frontClasp.position.set(0, L.boxH - 0.028 * S, L.boxD * 0.5 + 0.006 * S);
    animGroup.add(frontClasp);
    claspGeo.dispose();

    const pipGeo = makeRoundedBox(0.038 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const statusPip = markNamedPart(makeMesh('ammo_box_status_pip', pipGeo, matPip, false));
    statusPip.position.set(0, L.boxH - 0.028 * S, L.boxD * 0.5 + 0.013 * S);
    animGroup.add(statusPip);
    pipGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, sx] of [-1, 1].entries()) {
        const riv = makeMesh(idx === 0 ? 'clasp_rivet_r' : 'clasp_rivet_l', rivetGeo, matDarkIron);
        riv.position.set(sx * 0.024 * S, L.boxH - 0.028 * S, L.boxD * 0.5 + 0.012 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Back-3/4 hardware: Rear brass hinge knuckle & mounting plates
    const hingeBarGeo = makeLatheProfile([
        [0, -L.boxW * 0.36],
        [0.011 * S, -L.boxW * 0.36],
        [0.011 * S, L.boxW * 0.36],
        [0, L.boxW * 0.36]
    ], 10);
    const hingeBar = markNamedPart(makeMesh('ammo_box_rear_hinge', hingeBarGeo, matBrass));
    hingeBar.rotation.z = Math.PI * 0.5;
    hingeBar.position.set(0, L.boxH - 0.004 * S, -L.boxD * 0.5 - 0.006 * S);
    animGroup.add(hingeBar);
    hingeBarGeo.dispose();

    const hingePlateGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.3);
    for (const [idx, sx] of [-1, 1].entries()) {
        const plate = makeMesh(idx === 0 ? 'rear_hinge_plate_r' : 'rear_hinge_plate_l', hingePlateGeo, matDarkIron);
        plate.position.set(sx * L.boxW * 0.24, L.boxH - 0.024 * S, -L.boxD * 0.5 - 0.004 * S);
        animGroup.add(plate);
    }
    hingePlateGeo.dispose();

    // Structure knob: Corner guards + 2 loose spilled shells resting flat on floor
    if (hasLooseShells) {
        const cornerGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.3)
        );
        const corners = [
            [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'rl'], [1, -1, 'rr']
        ];
        for (const [cx, cz, tag] of corners) {
            const cg = makeMesh(`box_corner_guard_${tag}`, cornerGeo, matBrass);
            cg.position.set(
                cx * (L.boxW * 0.5 - 0.006 * S),
                0.024 * S,
                cz * (L.boxD * 0.5 - 0.006 * S)
            );
            animGroup.add(cg);
        }
        cornerGeo.dispose();

        const looseSpecs = [
            { tag: '1', x: L.boxW * 0.5 + 0.068 * S, z: L.boxD * 0.26, yaw: 0.42 },
            { tag: '2', x: L.boxW * 0.5 + 0.125 * S, z: -L.boxD * 0.06, yaw: -0.35 }
        ];
        for (const sp of looseSpecs) {
            const looseGrp = new THREE.Group();
            looseGrp.name = `loose_shell_${sp.tag}_grp`;
            looseGrp.position.set(sp.x, L.rRim, sp.z);
            looseGrp.rotation.set(0, sp.yaw, Math.PI * 0.5);

            const lHull = markNamedPart(makeMesh(`loose_shell_${sp.tag}_hull`, shellHullGeo, matHull));
            lHull.position.set(0, -L.shellH * 0.5, 0);
            looseGrp.add(lHull);

            const lBrass = makeMesh(`loose_shell_${sp.tag}_brass`, shellBrassGeo, matBrass);
            lBrass.position.set(0, -L.shellH * 0.5, 0);
            looseGrp.add(lBrass);

            const lPrimer = makeMesh(`loose_shell_${sp.tag}_primer`, primerGeo, matPrimer);
            lPrimer.position.set(0, -L.shellH * 0.5, 0);
            looseGrp.add(lPrimer);

            animGroup.add(looseGrp);
        }
    }

    shellHullGeo.dispose();
    shellBrassGeo.dispose();
    primerGeo.dispose();

    // Procedural Canvas Decals (front hero label, top lid crest, rear lot stamp)
    mountSurfaceDecal('decal_box_front', boxBody, matFrontDecal, [L.boxW * 0.78, L.boxH * 0.56], {
        face: '+z',
        offsetUV: [0, -0.012 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_lid_top', lidCap, matLidDecal, [L.boxW * 0.78, L.boxD * 0.74], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_box_back', boxBody, matBackDecal, [L.boxW * 0.70, L.boxH * 0.50], {
        face: '-z',
        offsetUV: [0, -0.012 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Standard Pickup Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(boxBody, { name: 'col_ammo_box_main', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(lidCap, { name: 'col_ammo_box_lid', type: 'box', parentNode: lidOffset, layer: 'pickup' });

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