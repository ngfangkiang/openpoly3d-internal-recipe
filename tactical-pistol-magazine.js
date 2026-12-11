// Asset: tactical_pistol_magazine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Stylized Vinyl Tactical Ammo Pickup

export const meta = {
    id: 'tactical_pistol_magazine',
    name: 'Tactical Pistol Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_magazine', 'energy_core'],
    sceneTags: ['magazine', 'ammo', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ops', options: ['obsidian_ops', 'fde_desert', 'od_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        magHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        hasExtendedBaseplate: { type: 'boolean', group: 'structure', default: true },
        hasPullLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 17-Rd Mag', values: { colorway: 'obsidian_ops', accentColor: '', magHeight: 0.34, hasExtendedBaseplate: true, hasPullLoop: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flush Mag', values: { colorway: 'obsidian_ops', accentColor: '', magHeight: 0.26, hasExtendedBaseplate: false, hasPullLoop: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Extended 30-Rd Stick', values: { colorway: 'fde_desert', accentColor: '', magHeight: 0.44, hasExtendedBaseplate: true, hasPullLoop: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', magHeight: 0.37, hasExtendedBaseplate: true, hasPullLoop: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Competition Mag', values: { colorway: 'od_ranger', accentColor: '#FF9E2C', magHeight: 0.31, hasExtendedBaseplate: false, hasPullLoop: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_sidearm_pistol', 'ammo_supply_crate', 'tactical_med_stim', 'holo_reflex_optic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ops', 'fde_desert', 'od_ranger'], 'obsidian_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const magHeight = clamp(options.magHeight, 0.26, 0.44, 0.34);
    const hasExtendedBaseplate = options.hasExtendedBaseplate !== undefined ? Boolean(options.hasExtendedBaseplate) : true;
    const hasPullLoop = options.hasPullLoop !== undefined ? Boolean(options.hasPullLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, magHeight, hasExtendedBaseplate, hasPullLoop, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        obsidian_ops: { body: '#363C46', rubber: '#22262E', steel: '#8B96A4', follower: '#FF6B2C', led: '#00E5FF', stencil: '#E6EEF7' },
        fde_desert: { body: '#A48B68', rubber: '#4E4132', steel: '#6C737E', follower: '#FF8A2B', led: '#FFB833', stencil: '#FFF6E5' },
        od_ranger: { body: '#4A5D46', rubber: '#283227', steel: '#7D8996', follower: '#E85D3F', led: '#52FF9A', stencil: '#EEF5EB' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ops;
    const ledHex = resolveHex(accentColor, pal.led);
    const capLabel = magHeight >= 0.40 ? '30 RDS' : (magHeight <= 0.28 ? '12 RDS' : '17 RDS');

    const extH = hasExtendedBaseplate ? 0.038 * S : 0;
    const L = strictLayout({
        S,
        magW: 0.088 * S,
        magD: 0.148 * S,
        bodyH: magHeight * S,
        baseW: 0.114 * S,
        baseD: 0.178 * S,
        baseH: 0.052 * S,
        extH,
        extW: 0.128 * S,
        extD: 0.194 * S,
        rakeRad: 0.175,
        rCase: 0.024 * S,
        caseLen: 0.092 * S,
        bulletLen: 0.048 * S,
        rBolt: 0.008 * S,
        rPort: 0.009 * S,
        rLoop: 0.011 * S
    });

    const matBody = makeMat('mat_mag_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_mag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_mag_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_mag_copper', 'metal_hardware', {
        color: '#C87544', roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matFollower = makeMat('mat_mag_follower', 'cloth_accent', {
        color: pal.follower, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_mag_window_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_mag_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ops;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_mag_body) matByName.mat_mag_body.color.set(p.body);
        if (matByName.mat_mag_rubber) matByName.mat_mag_rubber.color.set(p.rubber);
        if (matByName.mat_mag_steel) matByName.mat_mag_steel.color.set(p.steel);
        if (matByName.mat_mag_follower) matByName.mat_mag_follower.color.set(p.follower);
        if (matByName.mat_mag_led) {
            matByName.mat_mag_led.color.set(g);
            setDayEmissive(matByName.mat_mag_led, g, 0.35);
            setNightEmissive(matByName.mat_mag_led, g, 1.55);
        }
    });

    if (hasExtendedBaseplate) {
        const extGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.extW, L.extH, L.extD, 0.011 * S, 2, 2.5));
        const extPad = markNamedPart(makeMesh('mag_ext_bumper', extGeo, matRubber));
        extPad.position.set(0, L.extH * 0.5, 0.004 * S);
        animGroup.add(extPad);
        extGeo.dispose();

        const heelGeo = makeRoundedBox(L.extW * 0.72, L.extH * 0.56, 0.016 * S, 0.004 * S, 1, 2.4);
        const heelPlate = makeMesh('mag_ext_heel_plate', heelGeo, matSteel);
        heelPlate.position.set(0, L.extH * 0.5, -L.extD * 0.5 - 0.002 * S);
        animGroup.add(heelPlate);
        heelGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, 0], [L.rBolt, 0], [L.rBolt, 0.009 * S], [L.rBolt * 0.62, 0.012 * S], [0, 0.012 * S]
        ], 6);
        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`mag_ext_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sgn * (L.extW * 0.5 - 0.002 * S), L.extH * 0.5, 0.014 * S);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    const baseCenterY = L.extH + L.baseH * 0.5 - (hasExtendedBaseplate ? 0.006 * S : 0);
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.010 * S, 2, 2.5));
    const basePlate = markNamedPart(makeMesh('mag_base_plate', baseGeo, matRubber));
    basePlate.position.set(0, baseCenterY, 0);
    animGroup.add(basePlate);
    baseGeo.dispose();

    const toeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, L.baseH * 0.58, 0.026 * S, 0.007 * S, 1, 2.4));
    const toeLip = markNamedPart(makeMesh('mag_base_toe_lip', toeGeo, matSteel));
    toeLip.position.set(0, baseCenterY - L.baseH * 0.14, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(toeLip);
    toeGeo.dispose();

    const lockGeo = makeRoundedBox(L.baseW * 0.48, 0.014 * S, L.baseD * 0.36, 0.004 * S, 1, 2.4);
    const floorLock = makeMesh('mag_base_floor_lock', lockGeo, matSteel);
    floorLock.position.set(0, L.extH + 0.009 * S, -L.baseD * 0.24);
    animGroup.add(floorLock);
    lockGeo.dispose();

    const sideGripGeo = makeRoundedBox(0.010 * S, L.baseH * 0.52, L.baseD * 0.54, 0.003 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const grip = makeMesh(`mag_base_grip_${sgn > 0 ? 'l' : 'r'}`, sideGripGeo, matSteel);
        grip.position.set(sgn * (L.baseW * 0.5 + 0.002 * S), baseCenterY, 0.004 * S);
        animGroup.add(grip);
    }
    sideGripGeo.dispose();

    if (hasPullLoop) {
        const loopY = Math.max(0.022 * S, baseCenterY - 0.004 * S);
        const loopPts = [
            [-L.baseW * 0.28, loopY + 0.006 * S, -L.baseD * 0.42],
            [-L.baseW * 0.30, loopY + 0.002 * S, -L.baseD * 0.5 - 0.044 * S],
            [0, loopY - 0.004 * S, -L.baseD * 0.5 - 0.064 * S],
            [L.baseW * 0.30, loopY + 0.002 * S, -L.baseD * 0.5 - 0.044 * S],
            [L.baseW * 0.28, loopY + 0.006 * S, -L.baseD * 0.42]
        ];
        const loopGeo = makeTaperedTube(loopPts, L.rLoop, 18, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('mag_pull_loop', loopGeo, matRubber)));
        loopGeo.dispose();

        const clampGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const cl = makeMesh(`mag_pull_collar_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matSteel);
            cl.position.set(sgn * L.baseW * 0.29, loopY + 0.005 * S, -L.baseD * 0.5 + 0.002 * S);
            animGroup.add(cl);
        }
        clampGeo.dispose();
    }

    const rakedOriginY = baseCenterY + L.baseH * 0.5 - 0.018 * S;
    const magRakedOffset = makeOffsetGroup(animGroup, 'mag_raked_offset', [L.rakeRad, 0, 0], [0, rakedOriginY, 0]);

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW, L.bodyH, L.magD, 0.012 * S, 2, 2.5));
    const housingBody = markNamedPart(makeMesh('mag_housing_body', bodyGeo, matBody));
    housingBody.position.set(0, L.bodyH * 0.5, 0);
    magRakedOffset.add(housingBody);
    bodyGeo.dispose();

    const collarH = L.bodyH * 0.22;
    const collarY = L.bodyH - collarH * 0.5 - 0.008 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW + 0.014 * S, collarH, L.magD + 0.014 * S, 0.009 * S, 2, 2.5));
    const upperCollar = markNamedPart(makeMesh('mag_upper_steel_collar', collarGeo, matSteel));
    upperCollar.position.set(0, collarY, 0);
    magRakedOffset.add(upperCollar);
    collarGeo.dispose();

    if (hasPullLoop) {
        const bandH = 0.042 * S;
        const bandGeo = makeRoundedBox(L.magW + 0.014 * S, bandH, L.magD + 0.014 * S, 0.008 * S, 1, 2.4);
        const gripBand = markNamedPart(makeMesh('mag_grip_band', bandGeo, matRubber));
        gripBand.position.set(0, bandH * 0.5 + 0.022 * S, 0);
        magRakedOffset.add(gripBand);
        bandGeo.dispose();
    }

    const winH = L.bodyH * 0.44;
    const winD = L.magD * 0.46;
    const winY = L.bodyH * 0.48;
    const winW = 0.018 * S;
    const winX = L.magW * 0.5 + 0.005 * S;
    const recessFloorX = winX + winW * 0.5 - 0.008 * S;

    const roundStripGeo = makeRoundedBox(0.005 * S, 0.013 * S, winD * 0.62, 0.002 * S, 1, 2.4);
    const glassPaneGeo = makeRoundedBox(0.0025 * S, winH * 0.80, winD * 0.74, 0.001 * S, 1, 2.2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayGeo = makeRecessedPanel(winW, winH, winD, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const bay = markNamedPart(makeMesh(`mag_window_bay_${tag}`, bayGeo, matSteel));
        bay.position.set(sgn * winX, winY, 0.002 * S);
        magRakedOffset.add(bay);
        bayGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ry = winY - winH * 0.27 + (i / 3) * (winH * 0.54);
            const rStrip = makeMesh(`mag_window_round_${tag}_${i + 1}`, roundStripGeo, matBrass);
            rStrip.position.set(sgn * (recessFloorX + 0.003 * S), ry, 0.006 * S);
            magRakedOffset.add(rStrip);
        }

        const pane = makeMesh(`mag_window_glass_${tag}`, glassPaneGeo, matGlass, false);
        pane.position.set(sgn * (recessFloorX + 0.0065 * S), winY, 0.002 * S);
        magRakedOffset.add(pane);
    }
    roundStripGeo.dispose();
    glassPaneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', magRakedOffset, [0, winY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y']
    }));
    const ledBarGeo = makeRoundedBox(0.004 * S, winH * 0.66, 0.007 * S, 0.0015 * S, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const ledBar = makeMesh(`mag_led_bar_${sgn > 0 ? 'l' : 'r'}`, ledBarGeo, matLed, false);
        ledBar.position.set(sgn * (recessFloorX + 0.003 * S), 0, -winD * 0.30);
        corePivot.add(ledBar);
    }
    ledBarGeo.dispose();

    const rearPipGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const rearPip = makeMesh('mag_led_rear_pip', rearPipGeo, matLed, false);
    rearPip.position.set(0, L.bodyH * 0.24, -L.magD * 0.5 - 0.005 * S);
    corePivot.add(rearPip);
    rearPipGeo.dispose();

    const frontRibGeo = makeRoundedBox(L.magW * 0.62, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const fy = L.bodyH * 0.26 + (i / 3) * (L.bodyH * 0.34);
        const rib = makeMesh(`mag_front_rib_${i + 1}`, frontRibGeo, matRubber);
        rib.position.set(0, fy, L.magD * 0.5 + 0.003 * S);
        magRakedOffset.add(rib);
    }
    frontRibGeo.dispose();

    const catchGeo = makeRecessedPanel(L.magW * 0.44, 0.032 * S, 0.016 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '+z' });
    const catchNotch = markNamedPart(makeMesh('mag_catch_notch', catchGeo, matSteel));
    catchNotch.position.set(0, L.bodyH * 0.70, L.magD * 0.5 + 0.005 * S);
    magRakedOffset.add(catchNotch);
    catchGeo.dispose();

    const spineRibH = L.bodyH * 0.56;
    const spineRibGeo = makeRoundedBox(0.036 * S, spineRibH, 0.014 * S, 0.005 * S, 1, 2.4);
    const spineRib = markNamedPart(makeMesh('mag_rear_spine_rib', spineRibGeo, matRubber));
    spineRib.position.set(0, L.bodyH * 0.44, -L.magD * 0.5 - 0.003 * S);
    magRakedOffset.add(spineRib);
    spineRibGeo.dispose();

    const portRingGeo = makeLatheProfile([
        [0, 0], [L.rPort, 0], [L.rPort, 0.006 * S], [L.rPort * 0.65, 0.008 * S], [0, 0.008 * S]
    ], 10);
    portRingGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const py = L.bodyH * (0.28 + i * 0.16);
        const port = makeMesh(`mag_rear_witness_${i + 1}`, portRingGeo, matBrass);
        port.position.set(0, py, -L.magD * 0.5 - 0.009 * S);
        magRakedOffset.add(port);
    }
    portRingGeo.dispose();

    const matSideStencil = makeCanvasDecal('mat_mag_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('9x19 MM', w * 0.5, h * 0.36, w - 32);
        ctx2d.fillStyle = pal.follower;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(capLabel, w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.15 });

    mountSurfaceDecal('mag_side_stencil_l', upperCollar, matSideStencil, [L.magD * 0.64, collarH * 0.68], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: magRakedOffset
    });
    mountSurfaceDecal('mag_side_stencil_r', upperCollar, matSideStencil, [L.magD * 0.64, collarH * 0.68], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: magRakedOffset
    });

    const matRearStencil = makeCanvasDecal('mat_mag_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.fillRect(14, 16, w - 28, 6);
        ctx2d.fillRect(14, h - 22, w - 28, 6);
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPS-9', w * 0.5, h * 0.52, w - 28);
    }, { width: 128, height: 128, roughness: 0.38, metalness: 0.15 });

    mountSurfaceDecal('mag_rear_scale_decal', upperCollar, matRearStencil, [L.magW * 0.68, collarH * 0.64], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: magRakedOffset
    });

    const followerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW * 0.78, 0.022 * S, L.magD * 0.80, 0.005 * S, 1, 2.4));
    const follower = markNamedPart(makeMesh('mag_polymer_follower', followerGeo, matFollower));
    follower.position.set(0, L.bodyH - 0.002 * S, 0);
    follower.rotation.x = -0.07;
    magRakedOffset.add(follower);
    followerGeo.dispose();

    const lipPts = [
        [0, 0],
        [0.014 * S, 0],
        [0.015 * S, 0.026 * S],
        [0.003 * S, 0.044 * S],
        [-0.014 * S, 0.046 * S],
        [-0.014 * S, 0.036 * S],
        [0.001 * S, 0.033 * S],
        [0.004 * S, 0.016 * S]
    ];
    const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipPts, L.magD * 0.72, 0.003 * S, {
        axis: 'z', cornerRadius: 0.003 * S
    }));
    for (const sgn of [-1, 1]) {
        const lip = markNamedPart(makeMesh(`mag_feed_lip_${sgn > 0 ? 'l' : 'r'}`, lipGeo, matSteel));
        lip.position.set(sgn * (L.magW * 0.5 - 0.008 * S), L.bodyH - 0.006 * S, -0.006 * S);
        if (sgn < 0) lip.rotation.y = Math.PI;
        magRakedOffset.add(lip);
    }
    lipGeo.dispose();

    const roundCenterY = L.bodyH + L.rCase * 0.84;
    const caseStartZ = -L.magD * 0.44;
    const caseEndZ = caseStartZ + L.caseLen;
    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, caseStartZ],
        [L.rCase * 0.96, caseStartZ],
        [L.rCase * 0.98, caseStartZ + 0.008 * S],
        [L.rCase * 0.78, caseStartZ + 0.012 * S],
        [L.rCase * 0.78, caseStartZ + 0.018 * S],
        [L.rCase, caseStartZ + 0.022 * S],
        [L.rCase * 0.96, caseEndZ],
        [0, caseEndZ]
    ], 16));
    caseGeo.rotateX(Math.PI * 0.5);
    const topCase = markNamedPart(makeMesh('mag_top_cartridge_case', caseGeo, matBrass));
    topCase.position.set(0, roundCenterY, 0);
    topCase.rotation.x = -0.05;
    magRakedOffset.add(topCase);
    caseGeo.dispose();

    const bulletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, caseEndZ - 0.004 * S],
        [L.rCase * 0.90, caseEndZ - 0.004 * S],
        [L.rCase * 0.86, caseEndZ + L.bulletLen * 0.35],
        [L.rCase * 0.62, caseEndZ + L.bulletLen * 0.72],
        [L.rCase * 0.24, caseEndZ + L.bulletLen * 0.94],
        [0, caseEndZ + L.bulletLen]
    ], 16));
    bulletGeo.rotateX(Math.PI * 0.5);
    const topBullet = markNamedPart(makeMesh('mag_top_cartridge_bullet', bulletGeo, matCopper));
    topBullet.position.set(0, roundCenterY, 0);
    topBullet.rotation.x = -0.05;
    magRakedOffset.add(topBullet);
    bulletGeo.dispose();

    const primerGeo = makeLatheProfile([
        [0, 0], [L.rCase * 0.36, 0], [L.rCase * 0.36, 0.004 * S], [0, 0.004 * S]
    ], 10);
    primerGeo.rotateX(-Math.PI * 0.5);
    const primer = makeMesh('mag_top_cartridge_primer', primerGeo, matSteel);
    primer.position.set(0, roundCenterY - 0.003 * S, caseStartZ - 0.002 * S);
    magRakedOffset.add(primer);
    primerGeo.dispose();

    addSocket(
        'pickup_center',
        animGroup,
        [0, rakedOriginY + L.bodyH * 0.5, L.bodyH * 0.5 * Math.sin(L.rakeRad)],
        [0, 0, 0],
        { provides: 'pickup' }
    );
    addAutoCollider(animGroup, { name: 'col_magazine_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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