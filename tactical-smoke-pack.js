// Asset: tactical_smoke_pack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical open-top hard-shell smoke grenade carrier with 2-3 M18-style canisters,
// molded rubber cradle bays, stenciled decals, telemetry beacon, and optional steel roll-cage.

export const meta = {
    id: 'tactical_smoke_pack',
    name: 'Tactical Smoke Pack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable'],
    sceneTags: ['tactical', 'smoke', 'grenade', 'pack', 'military', 'pickup', 'loot', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_ops', options: ['olive_ops', 'urban_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Squad 3-Pack', values: { colorway: 'olive_ops', accentColor: '', canisterCount: 3, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Duo Pack', values: { colorway: 'urban_slate', accentColor: '', canisterCount: 2, hasRollCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher Pack', values: { colorway: 'hazard_amber', accentColor: '', canisterCount: 3, hasRollCage: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Beacon', values: { colorway: 'urban_slate', accentColor: '#00E5FF', canisterCount: 3, hasRollCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Rack Duo', values: { colorway: 'olive_ops', accentColor: '#FF3B6B', canisterCount: 2, hasRollCage: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_med_kit', 'tactical_ammo_crate', 'flashbang_canister', 'combat_supply_drop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_ops', 'urban_slate', 'hazard_amber'], 'olive_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterCount = clampInt(options.canisterCount, 2, 3, 3);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterCount, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_ops: { caseHex: '#485A44', canHex: '#63765C', rubber: '#2B3038', metal: '#9AA5B1', brass: '#D4A24C', accent: '#3AD67F', led: '#00E5FF' },
        urban_slate: { caseHex: '#3F4A58', canHex: '#5C6B7C', rubber: '#252A31', metal: '#B0BCC8', brass: '#C8A458', accent: '#2F81F7', led: '#00E5FF' },
        hazard_amber: { caseHex: '#52493D', canHex: '#C98A32', rubber: '#2A2D33', metal: '#8F99A5', brass: '#E0B24C', accent: '#FF9E2C', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_ops;
    const bandHex = resolveHex(accentColor, pal.accent);
    const ledHex = resolveHex(accentColor, pal.led);

    const rCan = 0.044 * S;
    const canH = 0.215 * S;
    const canPitch = 0.114 * S;
    const trayW = (canisterCount === 3 ? 0.392 : 0.278) * S;
    const trayD = 0.158 * S;
    const trayH = 0.124 * S;
    const footH = 0.014 * S;
    const trayBaseY = footH;
    const trayTopY = trayBaseY + trayH;
    const recessDepth = 0.036 * S;
    const canBaseY = trayTopY - recessDepth - 0.006 * S;

    const L = strictLayout({
        S, canisterCount, hasRollCage,
        rCan, canH, canPitch,
        trayW, trayD, trayH, footH, trayBaseY, trayTopY, recessDepth, canBaseY,
        rFuse: 0.018 * S, fuseH: 0.036 * S,
        rRing: 0.016 * S, rArch: 0.010 * S, rGrip: 0.017 * S,
        archTopY: canBaseY + canH + 0.094 * S
    });

    const matCase = makeMat('mat_pack_case', 'primary_surface', {
        color: pal.caseHex, roughness: 0.72, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCanBody = makeMat('mat_canister_body', 'primary_surface', {
        color: pal.canHex, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBand = makeMat('mat_smoke_band', 'cloth_accent', {
        color: bandHex, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tactical_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });

    const matDecalFront = makeCanvasDecal('mat_stencil_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(22, 26, 30, 0.88)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = bandHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = bandHex;
        ctx.fillRect(26, 26, 20, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('M18 SMOKE', 62, h * 0.36, w - 92);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText(`TAC-PACK // ${canisterCount}X CANISTER`, 62, h * 0.72, w - 92);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.06 });

    const matDecalBack = makeCanvasDecal('mat_stencil_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 32, 0.86)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PULL PIN · 2S DELAY', 32, h * 0.34, w - 64);
        ctx.fillStyle = '#EEF5FB';
        for (let b = 0; b < 18; b++) {
            const bw = (b % 3 === 0) ? 10 : 5;
            ctx.fillRect(34 + b * 24, h * 0.56, bw, 46);
        }
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_ops;
        const bHex = rHex(applied.accentColor, p.accent);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_pack_case) matByName.mat_pack_case.color.set(p.caseHex);
        if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.canHex);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_tactical_brass) matByName.mat_tactical_brass.color.set(p.brass);
        if (matByName.mat_smoke_band) matByName.mat_smoke_band.color.set(bHex);
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(lHex);
            setDayEmissive(matByName.mat_beacon_led, lHex, 0.35);
            setNightEmissive(matByName.mat_beacon_led, lHex, 1.45);
        }
    });

    // 1. Primary Hard-Shell Carrier Tray & Rubber Skid Feet
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.recessDepth, 0.008 * S, { upAxis: '+y' }));
    const trayMesh = makeMesh('pack_carrier_tray', trayGeo, matCase);
    trayMesh.position.set(0, L.trayBaseY + L.trayH * 0.5, 0);
    animGroup.add(markNamedPart(trayMesh));
    trayGeo.dispose();

    const foamGeo = makeRoundedBox(L.trayW - 0.044 * S, 0.018 * S, L.trayD - 0.044 * S, 0.004 * S, 1, 2.2);
    const foamMesh = makeMesh('pack_foam_liner', foamGeo, matRubber);
    foamMesh.position.set(0, L.trayTopY - L.recessDepth + 0.006 * S, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.008 * S, 0.046 * S, 0.005 * S, 1, 2.3);
    const footCoords = [
        [-L.trayW * 0.5 + 0.042 * S, -L.trayD * 0.5 + 0.036 * S],
        [L.trayW * 0.5 - 0.042 * S, -L.trayD * 0.5 + 0.036 * S],
        [-L.trayW * 0.5 + 0.042 * S, L.trayD * 0.5 - 0.036 * S],
        [L.trayW * 0.5 - 0.042 * S, L.trayD * 0.5 - 0.036 * S]
    ];
    for (const [fi, [fx, fz]] of footCoords.entries()) {
        const foot = makeMesh(`pack_rubber_foot_${fi + 1}`, footGeo, matRubber);
        foot.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Corner Bumpers, Front/Rear Stencil Plates & Rear MOLLE Webbing
    const bumperGeo = makeRoundedBox(0.028 * S, L.trayH - 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.3);
    const bumperSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [bi, [sx, sz]] of bumperSigns.entries()) {
        const bmp = makeMesh(`pack_corner_bumper_${bi + 1}`, bumperGeo, matRubber);
        bmp.position.set(sx * (L.trayW * 0.5 - 0.006 * S), L.trayBaseY + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.006 * S));
        animGroup.add(bmp);
    }
    bumperGeo.dispose();

    const plateW = (canisterCount === 3 ? 0.215 : 0.165) * S;
    const plateH = 0.072 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.012 * S, 0.003 * S, 1, 2.3));

    const frontPlate = makeMesh('pack_front_stencil_plate', plateGeo, matCase);
    frontPlate.position.set(0.018 * S, L.trayBaseY + L.trayH * 0.48, L.trayD * 0.5 + 0.002 * S);
    animGroup.add(markNamedPart(frontPlate));
    mountSurfaceDecal('pack_front_stencil_decal', frontPlate, matDecalFront, [plateW * 0.90, plateH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPlate = makeMesh('pack_rear_stencil_plate', plateGeo, matCase);
    backPlate.position.set(0, L.trayBaseY + L.trayH * 0.44, -L.trayD * 0.5 - 0.002 * S);
    animGroup.add(markNamedPart(backPlate));
    mountSurfaceDecal('pack_rear_stencil_decal', backPlate, matDecalBack, [plateW * 0.90, plateH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    plateGeo.dispose();

    const molleStrapGeo = makeRoundedBox(L.trayW - 0.072 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const molleTop = makeMesh('pack_rear_molle_bar', molleStrapGeo, matBand);
    molleTop.position.set(0, L.trayTopY - 0.018 * S, -L.trayD * 0.5 - 0.003 * S);
    animGroup.add(molleTop);
    molleStrapGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
    for (const [li, lx] of [-L.trayW * 0.34, L.trayW * 0.34].entries()) {
        const dRing = makeMesh(`pack_rear_dring_${li + 1}`, loopGeo, matBrass);
        dRing.position.set(lx, L.trayTopY - 0.018 * S, -L.trayD * 0.5 - 0.009 * S);
        dRing.rotation.x = Math.PI * 0.18;
        animGroup.add(dRing);
    }
    loopGeo.dispose();

    // 3. Asymmetric Front Telemetry Beacon Pod + Standard core_pivot
    const podX = -L.trayW * 0.5 + 0.048 * S;
    const podY = L.trayBaseY + L.trayH * 0.56;
    const podZ = L.trayD * 0.5 + 0.008 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.3));
    const podMesh = makeMesh('pack_telemetry_pod', podGeo, matRubber);
    podMesh.position.set(podX, podY, podZ);
    animGroup.add(markNamedPart(podMesh));
    podGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [podX, podY + 0.004 * S, podZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const ledGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    corePivot.add(markNamedPart(makeMesh('pack_beacon_led_core', ledGeo, matLed, false)));
    ledGeo.dispose();

    const lensGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.006 * S, 0.003 * S, 1, 2.2);
    const lensMesh = makeMesh('pack_beacon_lens', lensGeo, matLens, false);
    lensMesh.position.set(0, 0, 0.003 * S);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    // 4. Sculpted M18-Style Tactical Smoke Canisters
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan * 0.90, L.trayTopY - 0.010 * S],
        [L.rCan + 0.013 * S, L.trayTopY - 0.006 * S],
        [L.rCan + 0.013 * S, L.trayTopY + 0.016 * S],
        [L.rCan + 0.003 * S, L.trayTopY + 0.020 * S],
        [L.rCan * 0.90, L.trayTopY + 0.016 * S]
    ], 16));

    const canBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.canBaseY],
        [L.rCan * 0.88, L.canBaseY],
        [L.rCan, L.canBaseY + 0.012 * S],
        [L.rCan, L.canBaseY + L.canH * 0.42],
        [L.rCan * 0.96, L.canBaseY + L.canH * 0.44],
        [L.rCan * 0.96, L.canBaseY + L.canH * 0.48],
        [L.rCan, L.canBaseY + L.canH * 0.50],
        [L.rCan, L.canBaseY + L.canH * 0.88],
        [L.rCan * 0.84, L.canBaseY + L.canH * 0.96],
        [L.rCan * 0.56, L.canBaseY + L.canH],
        [0, L.canBaseY + L.canH]
    ], 18));

    const bandGeo = makeLatheProfile([
        [L.rCan * 0.99, L.canBaseY + L.canH * 0.54],
        [L.rCan + 0.0032 * S, L.canBaseY + L.canH * 0.55],
        [L.rCan + 0.0032 * S, L.canBaseY + L.canH * 0.72],
        [L.rCan * 0.99, L.canBaseY + L.canH * 0.73]
    ], 18);

    const fuseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.canBaseY + L.canH - 0.008 * S],
        [L.rFuse * 1.15, L.canBaseY + L.canH - 0.008 * S],
        [L.rFuse * 1.15, L.canBaseY + L.canH + 0.008 * S],
        [L.rFuse, L.canBaseY + L.canH + 0.010 * S],
        [L.rFuse, L.canBaseY + L.canH + L.fuseH * 0.72],
        [L.rFuse * 1.18, L.canBaseY + L.canH + L.fuseH * 0.86],
        [L.rFuse * 0.88, L.canBaseY + L.canH + L.fuseH],
        [0, L.canBaseY + L.canH + L.fuseH]
    ], 14));

    const spoonPts = [
        [0, L.canBaseY + L.canH + L.fuseH * 0.86, 0.004 * S],
        [0, L.canBaseY + L.canH + L.fuseH * 0.92, L.rCan * 0.85],
        [0, L.canBaseY + L.canH + 0.006 * S, L.rCan + 0.012 * S],
        [0, L.canBaseY + L.canH * 0.62, L.rCan + 0.014 * S],
        [0, L.canBaseY + L.canH * 0.40, L.rCan + 0.019 * S]
    ];
    const spoonGeo = makeTaperedTube(spoonPts, 0.0055 * S, 12, 6, { profile: 'strap', aspect: 2.2 });
    const pinRingGeo = new THREE.TorusGeometry(L.rRing, 0.0032 * S, 6, 14);
    const pinStemGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.022 * S, 6);
    const ventGeo = new THREE.CylinderGeometry(0.0058 * S, 0.0068 * S, 0.010 * S, 8);
    const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

    for (let i = 0; i < canisterCount; i++) {
        const cx = (i - (canisterCount - 1) * 0.5) * L.canPitch;
        const idx = i + 1;

        const cradle = makeMesh(`smoke_cradle_${idx}`, cradleGeo, matRubber);
        cradle.position.set(cx, 0, 0);
        animGroup.add(cradle);

        const body = makeMesh(`smoke_canister_${idx}`, canBodyGeo, matCanBody);
        body.position.set(cx, 0, 0);
        animGroup.add(markNamedPart(body));

        const band = makeMesh(`smoke_band_${idx}`, bandGeo, matBand);
        band.position.set(cx, 0, 0);
        animGroup.add(band);

        const fuse = makeMesh(`smoke_fuse_${idx}`, fuseGeo, matMetal);
        fuse.position.set(cx, 0, 0);
        animGroup.add(markNamedPart(fuse));

        const spoon = makeMesh(`smoke_spoon_${idx}`, spoonGeo, matMetal);
        spoon.position.set(cx, 0, 0);
        animGroup.add(spoon);

        const pinStem = makeMesh(`smoke_pin_stem_${idx}`, pinStemGeo, matBrass);
        pinStem.position.set(cx - L.rFuse * 0.95, L.canBaseY + L.canH + L.fuseH * 0.56, 0.005 * S);
        pinStem.rotation.z = Math.PI * 0.5;
        animGroup.add(pinStem);

        const pinRing = makeMesh(`smoke_pull_ring_${idx}`, pinRingGeo, matBrass);
        pinRing.position.set(cx - L.rFuse * 1.65 - L.rRing * 0.45, L.canBaseY + L.canH + L.fuseH * 0.48, 0.012 * S);
        pinRing.rotation.set(0.24, 0.35 + (i - 1) * 0.14, -0.32);
        animGroup.add(markNamedPart(pinRing));

        for (let v = 0; v < 4; v++) {
            const va = (v * 0.5 + 0.25) * Math.PI;
            const vent = makeMesh(`smoke_vent_${idx}_${v + 1}`, ventGeo, matRubber);
            vent.position.set(
                cx + Math.cos(va) * L.rCan * 0.62,
                L.canBaseY + L.canH - 0.004 * S,
                Math.sin(va) * L.rCan * 0.62
            );
            animGroup.add(vent);
        }

        const pip = makeMesh(`smoke_charge_pip_${idx}`, pipGeo, matLed, false);
        pip.position.set(cx, L.canBaseY + L.canH * 0.80, L.rCan + 0.002 * S);
        animGroup.add(pip);
    }

    cradleGeo.dispose();
    canBodyGeo.dispose();
    bandGeo.dispose();
    fuseGeo.dispose();
    spoonGeo.dispose();
    pinRingGeo.dispose();
    pinStemGeo.dispose();
    ventGeo.dispose();
    pipGeo.dispose();

    // 5. Optional Protective Steel Roll-Cage Handle, Side Brackets & Tactical Latches
    if (hasRollCage) {
        const legX = L.trayW * 0.5 + 0.008 * S;
        const bracketY = L.trayBaseY + L.trayH * 0.64;

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.062 * S, 0.048 * S, 0.005 * S, 1, 2.3));
        const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.010 * S, 6);
        for (const [si, sgn] of [-1, 1].entries()) {
            const sideTag = sgn < 0 ? 'r' : 'l';
            const brk = makeMesh(`pack_cage_bracket_${sideTag}`, bracketGeo, matMetal);
            brk.position.set(sgn * (L.trayW * 0.5 + 0.004 * S), bracketY, 0);
            animGroup.add(markNamedPart(brk));

            for (const bz of [-0.013 * S, 0.013 * S]) {
                const bolt = makeMesh(`pack_bracket_bolt_${si + 1}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(sgn * (L.trayW * 0.5 + 0.016 * S), bracketY, bz);
                bolt.rotation.z = Math.PI * 0.5;
                animGroup.add(bolt);
            }
        }
        bracketGeo.dispose();
        boltGeo.dispose();

        const archPts = [
            [-legX, bracketY, 0],
            [-legX - 0.006 * S, L.trayTopY + 0.095 * S, 0],
            [-legX * 0.84, L.archTopY - 0.012 * S, 0],
            [-legX * 0.42, L.archTopY, 0],
            [0, L.archTopY, 0],
            [legX * 0.42, L.archTopY, 0],
            [legX * 0.84, L.archTopY - 0.012 * S, 0],
            [legX + 0.006 * S, L.trayTopY + 0.095 * S, 0],
            [legX, bracketY, 0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, L.rArch, 28, 10, { profile: 'round' }));
        animGroup.add(markNamedPart(makeMesh('pack_roll_cage_arch', archGeo, matMetal)));
        archGeo.dispose();

        const gripLen = 0.135 * S;
        const gripGeo = makeLatheProfile([
            [0, -gripLen * 0.5],
            [L.rGrip * 0.82, -gripLen * 0.5],
            [L.rGrip, -gripLen * 0.40],
            [L.rGrip * 0.94, -gripLen * 0.22],
            [L.rGrip, 0],
            [L.rGrip * 0.94, gripLen * 0.22],
            [L.rGrip, gripLen * 0.40],
            [L.rGrip * 0.82, gripLen * 0.5],
            [0, gripLen * 0.5]
        ], 14);
        const gripMesh = makeMesh('pack_carry_handle_grip', gripGeo, matRubber);
        gripMesh.position.set(0, L.archTopY, 0);
        gripMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(markNamedPart(gripMesh));
        gripGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.3));
        for (const [li, lx] of [-L.trayW * 0.36, L.trayW * 0.36].entries()) {
            const latch = makeMesh(`pack_front_latch_${li + 1}`, latchGeo, matBrass);
            latch.position.set(lx, L.trayTopY - 0.028 * S, L.trayD * 0.5 + 0.006 * S);
            animGroup.add(latch);
        }
        latchGeo.dispose();

        // Asymmetric tactical pull-tag ribbon on +X flank
        const tagGeo = makeRoundedBox(0.010 * S, 0.064 * S, 0.024 * S, 0.003 * S, 1, 2.2);
        const pullTag = makeMesh('pack_tactical_pull_tag', tagGeo, matBand);
        pullTag.position.set(legX + 0.012 * S, bracketY - 0.024 * S, 0.014 * S);
        pullTag.rotation.set(0.08, 0, -0.14);
        animGroup.add(markNamedPart(pullTag));
        tagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.trayTopY + 0.04 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_smoke_pack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}