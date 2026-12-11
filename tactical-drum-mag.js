// Asset: tactical_drum_mag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical High-Capacity Drum Magazine (Archetype #6 loot_pickup · Rig: handheld_showcase)
// Features modular witness window with brass rounds, articulated spring-winder pivot, and night-ops tritium pips.

export const meta = {
    id: 'tactical_drum_mag',
    name: 'Tactical Drum Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_magazine'],
    sceneTags: ['ammo', 'magazine', 'drum_mag', 'tactical', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'fde_desert', 'olive_drab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumRadius: { type: 'number', group: 'proportion', default: 0.155, min: 0.125, max: 0.185, step: 0.015 },
        hasSightWindow: { type: 'boolean', group: 'structure', default: true },
        hasWinderLever: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '60-Rd Tactical Drum',
            values: { colorway: 'tactical_black', accentColor: '', drumRadius: 0.155, hasSightWindow: true, hasWinderLever: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 40-Rd Drum',
            values: { colorway: 'olive_drab', accentColor: '', drumRadius: 0.125, hasSightWindow: false, hasWinderLever: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 100-Rd Drum',
            values: { colorway: 'fde_desert', accentColor: '', drumRadius: 0.185, hasSightWindow: true, hasWinderLever: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night-Ops Tritium Drum',
            values: { colorway: 'tactical_black', accentColor: '#00E5FF', drumRadius: 0.155, hasSightWindow: true, hasWinderLever: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Field Drum',
            values: { colorway: 'fde_desert', accentColor: '#FF9E2C', drumRadius: 0.165, hasSightWindow: false, hasWinderLever: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'scifi_assault_rifle', 'med_stim_pack', 'tactical_holo_sight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeOffsetGroup, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_black', 'fde_desert', 'olive_drab'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumRadius = clamp(options.drumRadius, 0.125, 0.185, 0.155);
    const hasSightWindow = options.hasSightWindow !== undefined ? Boolean(options.hasSightWindow) : true;
    const hasWinderLever = options.hasWinderLever !== undefined ? Boolean(options.hasWinderLever) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, drumRadius, hasSightWindow, hasWinderLever, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { body: '#3C434D', trim: '#252A30', steel: '#7D8794', accent: '#FF9E2C' },
        fde_desert: { body: '#9B825D', trim: '#3A342C', steel: '#6D747E', accent: '#00E5FF' },
        olive_drab: { body: '#4D5C43', trim: '#292F26', steel: '#76808A', accent: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_black;
    const accHex = resolveHex(accentColor, pal.accent);

    const rDrum = drumRadius * S;
    const drumDepth = 0.132 * S;
    const footH = 0.022 * S;
    const drumCenterY = rDrum + footH;
    const towerW = 0.078 * S;
    const towerD = 0.098 * S;
    const towerH = 0.152 * S;
    const towerBaseY = drumCenterY + rDrum * 0.72;
    const topY = towerBaseY + towerH;

    const L = strictLayout({
        S,
        rDrum,
        drumDepth,
        halfDepth: drumDepth * 0.5,
        footH,
        drumCenterY,
        rHub: rDrum * 0.34,
        rWindowMid: rDrum * 0.64,
        rCartridge: 0.0115 * S,
        rBolt: 0.0085 * S,
        towerW,
        towerD,
        towerH,
        towerBaseY,
        topY,
        hasSightWindow,
        hasWinderLever
    });

    const matDrumBody = makeMat('mat_drum_body', 'primary_surface', {
        color: pal.body, roughness: 0.70, metalness: 0.04,
        microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset || 'subtle', aoAxis: 'radial_y'
    });
    const matTowerBody = makeMat('mat_tower_body', 'primary_surface', {
        color: pal.body, roughness: 0.68, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_casing', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_copper_tip', 'metal_hardware', {
        color: '#C87533', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
        color: '#B8D8E8', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: accHex, roughness: 0.16, metalness: 0.06,
        emissive: accHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: accHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_tower_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 29, 0.72)';
        ctx.fillRect(24, 36, w - 48, h - 72);
        ctx.strokeStyle = '#E6ECF2';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 36, w - 48, h - 72);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56 NATO', w * 0.5, h * 0.40, w - 96);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('HI-CAP DRUM', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_rear_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#1E2329';
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#8E99A8';
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.74), cy + Math.sin(a) * (r * 0.74));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
            ctx.lineWidth = i % 3 === 0 ? 10 : 5;
            ctx.strokeStyle = i >= 9 ? '#FF9E2C' : '#DCE4EC';
            ctx.stroke();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('60 RD', cx, cy - 16, r * 1.3);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('TENSION OK', cx, cy + 58, r * 1.3);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
        if (matByName.mat_tower_body) matByName.mat_tower_body.color.set(p.body);
        if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.trim);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.35);
            setNightEmissive(matByName.mat_status_led, g, 1.45);
        }
    });

    // 1. Primary Drum Housing (Lathe along local Y, rotated +90 deg X -> axis along Z)
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfDepth],
        [L.rDrum * 0.80, -L.halfDepth],
        [L.rDrum * 0.94, -L.halfDepth * 0.86],
        [L.rDrum, -L.halfDepth * 0.68],
        [L.rDrum, L.halfDepth * 0.68],
        [L.rDrum * 0.94, L.halfDepth * 0.86],
        [L.rDrum * 0.80, L.halfDepth],
        [0, L.halfDepth]
    ], 24));
    const drumMesh = markNamedPart(makeMesh('drum_housing_main', drumGeo, matDrumBody));
    drumMesh.position.set(0, L.drumCenterY, 0);
    drumMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // 2. Perimeter Tactical Grip Ribs (8 radial chunks around drum circumference)
    const ribGeo = makeRoundedBox(0.022 * S, 0.032 * S, L.drumDepth * 0.78, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        if (Math.sin(ang) > 0.82) continue;
        const rib = makeMesh(`drum_grip_rib_${i + 1}`, ribGeo, matRubber);
        const rPos = L.rDrum - 0.004 * S;
        rib.position.set(Math.cos(ang) * rPos, L.drumCenterY + Math.sin(ang) * rPos, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Rubberized Stabilizer Footpad (Ground Contact Lock at y = 0)
    const footBaseGeo = makeRoundedBox(L.rDrum * 1.16, 0.036 * S, L.drumDepth * 1.06, 0.009 * S, 2, 2.3);
    const footBase = markNamedPart(makeMesh('drum_stabilizer_foot', footBaseGeo, matRubber));
    footBase.position.set(0, 0.018 * S, 0);
    animGroup.add(footBase);
    footBaseGeo.dispose();

    for (const [si, sgn] of [[-1], [1]].map((v, idx) => [idx, v[0]])) {
        const lugGeo = makeRoundedBox(0.032 * S, 0.026 * S, L.drumDepth * 1.12, 0.006 * S, 2, 2.3);
        const lug = makeMesh(`drum_foot_bumper_${si === 0 ? 'r' : 'l'}`, lugGeo, matSteel);
        lug.position.set(sgn * L.rDrum * 0.44, 0.024 * S, 0);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    // 4. Upper Feed Tower, Transition Collar, Steel Feed Lips & Hero Top Cartridge
    const collarGeo = makeRoundedBox(L.towerW + 0.024 * S, 0.044 * S, L.towerD + 0.024 * S, 0.009 * S, 2, 2.35);
    const collarMesh = markNamedPart(makeMesh('feed_tower_collar', collarGeo, matRubber));
    collarMesh.position.set(0, L.towerBaseY + 0.016 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.009 * S, { segments: 2, smoothness: 2.35, taper: 0.92 });
    const towerMesh = markNamedPart(makeMesh('feed_tower_body', towerGeo, matTowerBody));
    towerMesh.position.set(0, L.towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerMesh);
    towerGeo.dispose();

    mountSurfaceDecal('tower_caliber_decal', towerMesh, matStencilDecal, [L.towerW * 0.78, L.towerH * 0.34], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.008 * S], conformToSurface: 'auto', parent: animGroup
    });

    const catchGeo = makeRecessedPanel(L.towerW * 0.56, 0.028 * S, 0.018 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
    const catchMesh = makeMesh('mag_catch_recess', catchGeo, matSteel);
    catchMesh.position.set(0, L.towerBaseY + L.towerH * 0.62, -L.towerD * 0.5 - 0.003 * S);
    animGroup.add(catchMesh);
    catchGeo.dispose();

    const stopGeo = makeRoundedBox(L.towerW + 0.014 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3);
    const stopMesh = makeMesh('tower_overinsert_stop', stopGeo, matRubber);
    stopMesh.position.set(0, L.towerBaseY + L.towerH * 0.52, L.towerD * 0.5 + 0.002 * S);
    animGroup.add(stopMesh);
    stopGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, L.towerD * 0.84, 0.004 * S, 2, 2.2));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lip = makeMesh(`feed_lip_${side}`, lipGeo, matSteel);
        lip.position.set(sgn * (L.towerW * 0.34), L.topY + 0.008 * S, 0);
        lip.rotation.z = sgn * 0.22;
        animGroup.add(lip);
    }
    lipGeo.dispose();

    const topCasingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [L.rCartridge * 0.92, -0.036 * S], [L.rCartridge, -0.028 * S],
        [L.rCartridge, 0.016 * S], [L.rCartridge * 0.72, 0.028 * S], [0, 0.028 * S]
    ], 12));
    const topCasing = markNamedPart(makeMesh('top_cartridge_casing', topCasingGeo, matBrass));
    topCasing.position.set(0, L.topY + 0.006 * S, -0.004 * S);
    topCasing.rotation.x = Math.PI * 0.5;
    animGroup.add(topCasing);
    topCasingGeo.dispose();

    const topTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.024 * S], [L.rCartridge * 0.68, 0.024 * S],
        [L.rCartridge * 0.44, 0.044 * S], [0, 0.056 * S]
    ], 12));
    const topTip = makeMesh('top_cartridge_bullet', topTipGeo, matCopper);
    topTip.position.set(0, L.topY + 0.006 * S, -0.004 * S);
    topTip.rotation.x = Math.PI * 0.5;
    animGroup.add(topTip);
    topTipGeo.dispose();

    // 5. Front Faceplate: Center Hub, Bolts & Optional Witness Window with Visible Rounds
    const frontHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 1.12, 0], [L.rHub * 1.12, 0.012 * S],
        [L.rHub * 0.94, 0.022 * S], [0, 0.022 * S]
    ], 18));
    const frontHub = markNamedPart(makeMesh('front_center_hub', frontHubGeo, matSteel));
    frontHub.position.set(0, L.drumCenterY, L.halfDepth - 0.004 * S);
    frontHub.rotation.x = Math.PI * 0.5;
    animGroup.add(frontHub);
    frontHubGeo.dispose();

    const ledRingGeo = makeLatheProfile([
        [L.rHub * 1.06, 0], [L.rHub * 1.18, 0], [L.rHub * 1.18, 0.009 * S], [L.rHub * 1.06, 0.009 * S]
    ], 18);
    const ledRing = makeMesh('front_hub_led_ring', ledRingGeo, matLed, false);
    ledRing.position.set(0, L.drumCenterY, L.halfDepth + 0.001 * S);
    ledRing.rotation.x = Math.PI * 0.5;
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.009 * S], [L.rBolt * 0.72, 0.012 * S], [0, 0.012 * S]
    ], 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rPos = L.rDrum * 0.82;
        const fb = makeMesh(`front_bolt_${i + 1}`, boltGeo, matBrass);
        fb.position.set(Math.cos(a) * rPos, L.drumCenterY + Math.sin(a) * rPos, L.halfDepth - 0.003 * S);
        fb.rotation.x = Math.PI * 0.5;
        animGroup.add(fb);

        const rb = makeMesh(`rear_bolt_${i + 1}`, boltGeo, matSteel);
        rb.position.set(Math.cos(a) * rPos, L.drumCenterY + Math.sin(a) * rPos, -L.halfDepth + 0.003 * S);
        rb.rotation.x = -Math.PI * 0.5;
        animGroup.add(rb);
    }
    boltGeo.dispose();

    if (L.hasSightWindow) {
        const winBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWindowMid - 0.028 * S, 0], [L.rWindowMid + 0.028 * S, 0],
            [L.rWindowMid + 0.024 * S, 0.014 * S], [L.rWindowMid - 0.024 * S, 0.014 * S]
        ], 22));
        const winBezel = markNamedPart(makeMesh('sight_window_bezel', winBezelGeo, matRubber));
        winBezel.position.set(0, L.drumCenterY, L.halfDepth - 0.004 * S);
        winBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(winBezel);
        winBezelGeo.dispose();

        const roundBaseGeo = makeLatheProfile([
            [0, 0], [L.rCartridge * 1.15, 0], [L.rCartridge * 1.15, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const primerGeo = makeLatheProfile([
            [0, 0.010 * S], [L.rCartridge * 0.42, 0.010 * S], [L.rCartridge * 0.42, 0.014 * S], [0, 0.014 * S]
        ], 8);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const cx = Math.cos(a) * L.rWindowMid;
            const cy = L.drumCenterY + Math.sin(a) * L.rWindowMid;
            const rnd = makeMesh(`window_brass_round_${i + 1}`, roundBaseGeo, matBrass);
            rnd.position.set(cx, cy, L.halfDepth - 0.002 * S);
            rnd.rotation.x = Math.PI * 0.5;
            animGroup.add(rnd);

            const prm = makeMesh(`window_round_primer_${i + 1}`, primerGeo, matCopper);
            prm.position.set(cx, cy, L.halfDepth - 0.001 * S);
            prm.rotation.x = Math.PI * 0.5;
            animGroup.add(prm);
        }
        roundBaseGeo.dispose();
        primerGeo.dispose();

        const winLensGeo = makeLatheProfile([
            [L.rWindowMid - 0.021 * S, 0.013 * S], [L.rWindowMid + 0.021 * S, 0.013 * S],
            [L.rWindowMid + 0.021 * S, 0.018 * S], [L.rWindowMid - 0.021 * S, 0.018 * S]
        ], 22);
        const winLens = markNamedPart(makeMesh('sight_window_glass', winLensGeo, matGlass, false));
        winLens.position.set(0, L.drumCenterY, L.halfDepth - 0.002 * S);
        winLens.rotation.x = Math.PI * 0.5;
        animGroup.add(winLens);
        winLensGeo.dispose();
    } else {
        const plateRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHub * 1.24, 0], [L.rDrum * 0.76, 0],
            [L.rDrum * 0.72, 0.014 * S], [L.rHub * 1.30, 0.014 * S]
        ], 20));
        const plateRing = markNamedPart(makeMesh('sealed_armor_faceplate', plateRingGeo, matRubber));
        plateRing.position.set(0, L.drumCenterY, L.halfDepth - 0.003 * S);
        plateRing.rotation.x = Math.PI * 0.5;
        animGroup.add(plateRing);
        plateRingGeo.dispose();

        const barGeo = makeRoundedBox(L.rDrum * 1.32, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.3);
        for (const [bi, rotZ] of [[1, 0], [2, Math.PI * 0.5]]) {
            const bar = makeMesh(`sealed_armor_brace_${bi}`, barGeo, matSteel);
            bar.position.set(0, L.drumCenterY, L.halfDepth + 0.008 * S);
            bar.rotation.z = rotZ;
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    // 6. Rear Faceplate: Tension Dome + Circular Capacity Gauge Decal (Back-3/4 Polish)
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDrum * 0.58, 0], [L.rDrum * 0.54, 0.016 * S], [0, 0.016 * S]
    ], 20));
    const rearCap = markNamedPart(makeMesh('rear_tension_dome', rearCapGeo, matRubber));
    rearCap.position.set(0, L.drumCenterY, -L.halfDepth + 0.003 * S);
    rearCap.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const rearPlaqueGeo = makeRoundedBox(L.rDrum * 0.88, L.rDrum * 0.88, 0.012 * S, 0.004 * S, 1, 2.2);
    const rearPlaque = makeMesh('rear_gauge_plate', rearPlaqueGeo, matSteel);
    rearPlaque.position.set(0, L.drumCenterY, -L.halfDepth - 0.012 * S);
    animGroup.add(rearPlaque);
    rearPlaqueGeo.dispose();

    mountSurfaceDecal('rear_capacity_gauge_decal', rearPlaque, matGaugeDecal, [L.rDrum * 0.82, L.rDrum * 0.82], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Localized Night-Ops Tritium Ammo-Status Pips (<= 10% surface accent)
    const pipGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.022 * S;
        const pipF = makeMesh(`status_led_front_${i + 1}`, pipGeo, matLed, false);
        pipF.position.set(px, L.towerBaseY + 0.022 * S, L.towerD * 0.5 + 0.011 * S);
        animGroup.add(pipF);

        const pipB = makeMesh(`status_led_rear_${i + 1}`, pipGeo, matLed, false);
        pipB.position.set(px, L.towerBaseY + 0.022 * S, -L.towerD * 0.5 - 0.011 * S);
        animGroup.add(pipB);
    }
    pipGeo.dispose();

    // 8. Optional Articulated Spring-Winder Lever Pivot + Side Tactical Bumper Rails
    if (L.hasWinderLever) {
        const winderPivot = mountPivotAtLocal('winder_pivot', animGroup, [0, L.drumCenterY, L.halfDepth + 0.018 * S], {
            role: 'mechanism_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-180, 180] }
        });
        const winderOffset = makeOffsetGroup(winderPivot, 'winder_offset', { rot: [0, 0, -0.42] });

        const armLen = L.rDrum * 0.56;
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const armMesh = markNamedPart(makeMesh('winder_crank_arm', armGeo, matSteel));
        armMesh.position.set(armLen * 0.42, 0, 0.006 * S);
        winderOffset.add(armMesh);
        armGeo.dispose();

        const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.018 * S, 0.014 * S], [0.016 * S, 0.026 * S], [0, 0.028 * S]
        ], 12));
        const knobMesh = makeMesh('winder_thumb_knob', knobGeo, matRubber);
        knobMesh.position.set(armLen * 0.84, 0, 0.008 * S);
        knobMesh.rotation.x = Math.PI * 0.5;
        winderOffset.add(knobMesh);
        knobGeo.dispose();

        const sideRailGeo = makeRoundedBox(0.026 * S, L.rDrum * 0.62, L.drumDepth * 0.66, 0.007 * S, 2, 2.35);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const rail = makeMesh(`drum_side_rail_${side}`, sideRailGeo, matSteel);
            rail.position.set(sgn * (L.rDrum + 0.006 * S), L.drumCenterY, 0);
            animGroup.add(rail);
        }
        sideRailGeo.dispose();
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.drumCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('mag_feed_mount', animGroup, [0, L.topY, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addAutoCollider(animGroup, { name: 'col_drum_mag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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