// Asset: bandage_adhesive_box | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright vinyl-chibi first-aid adhesive bandage dispenser box with hinged flip-top lid, recessed cavity, sterile packets & status LED.

export const meta = {
    id: 'bandage_adhesive_box',
    name: 'Bandage Adhesive Box',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'openable_lid'],
    sceneTags: ['bandage', 'adhesive', 'first_aid', 'medical', 'healing', 'box', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'clinic_mint', 'tactical_olive', 'kids_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        lidOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasMetalHardware: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic First-Aid Tin', values: { colorway: 'classic_red', accentColor: '', boxHeight: 1.0, lidOpen: 0.35, hasMetalHardware: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Clinic Pack', values: { colorway: 'clinic_mint', accentColor: '', boxHeight: 0.78, lidOpen: 0.0, hasMetalHardware: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Family Value Dispenser', values: { colorway: 'classic_red', accentColor: '#D4A24C', boxHeight: 1.25, lidOpen: 0.85, hasMetalHardware: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Field Med-Box', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', boxHeight: 1.05, lidOpen: 0.55, hasMetalHardware: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastel Cozy Strips', values: { colorway: 'kids_pastel', accentColor: '#FF8A80', boxHeight: 0.92, lidOpen: 0.65, hasMetalHardware: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit_case', 'antiseptic_spray_bottle', 'sterile_gauze_roll_pack', 'emergency_ice_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal,
        makeOffsetGroup, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'clinic_mint', 'tactical_olive', 'kids_pastel'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxHeight = clamp(options.boxHeight, 0.75, 1.30, 1.0);
    const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.35);
    const hasMetalHardware = options.hasMetalHardware !== undefined ? Boolean(options.hasMetalHardware) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boxHeight, lidOpen, hasMetalHardware, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: { body: '#F7F5F0', trim: '#C93B4B', base: '#3A414A', metal: '#B8C4D0', fabric: '#E8C39E', paper: '#FFF6E5', led: '#3B8C5A' },
        clinic_mint: { body: '#EEF8F5', trim: '#2E9E83', base: '#3E545A', metal: '#C4D0DA', fabric: '#EACBA8', paper: '#F9FCF9', led: '#00E5FF' },
        tactical_olive: { body: '#6D7A63', trim: '#D4A24C', base: '#2E333B', metal: '#525964', fabric: '#C9AE8B', paper: '#EFE6D2', led: '#FF9E2C' },
        kids_pastel: { body: '#FFF4E8', trim: '#5B9BD5', base: '#7A828E', metal: '#D4A24C', fabric: '#FFB5A7', paper: '#FFFDF7', led: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const accentHex = resolveHex(accentColor, pal.trim);
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        boxW: 0.28 * S,
        bodyH: 0.34 * boxHeight * S,
        boxD: 0.132 * S,
        baseH: 0.020 * S,
        lidH: 0.052 * S,
        wallT: 0.016 * S,
        cavityD: Math.min(0.14 * S, 0.34 * boxHeight * S * 0.48),
        boxH: 0.020 * S + 0.34 * boxHeight * S - 0.006 * S,
        rHinge: 0.0085 * S,
        rLed: 0.013 * S,
        lidOpenRad: lidOpen * (84 * Math.PI / 180)
    });

    const matBody = makeMat('mat_box_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06,
        microKind: 'panel_lines', normalScale: 0.16, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
        color: accentHex, roughness: 0.34, metalness: 0.08, aoMode: 'warm'
    });
    const matBase = makeMat('mat_box_base', 'secondary_trim', {
        color: pal.base, roughness: 0.68, metalness: 0.05, microKind: 'rubber', normalScale: 0.22
    });
    const matMetal = makeMat('mat_box_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFabric = makeMat('mat_bandage_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.28, aoMode: 'warm'
    });
    const matGauze = makeMat('mat_bandage_gauze', 'cloth_accent', {
        color: '#FAFAFA', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.22
    });
    const matPaper = makeMat('mat_bandage_paper', 'wood_natural', {
        color: pal.paper, roughness: 0.80, metalness: 0.0, aoMode: 'warm'
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_led_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });

    const matDecalFront = makeCanvasDecal('decal_front_label_mat', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = accentHex;
        ctx.fillRect(14, 14, w - 28, 74);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIRST AID', w * 0.5, 52, w - 64);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ADHESIVE BANDAGES', w * 0.5, 136, w - 56);
        ctx.fillStyle = '#6A737D';
        ctx.font = '22px sans-serif';
        ctx.fillText('STERILE FLEX-STRIP • 30 CT', w * 0.5, 174, w - 64);
        ctx.fillStyle = pal.fabric;
        ctx.beginPath();
        ctx.roundRect(w * 0.16, 206, w * 0.68, 56, 28);
        ctx.fill();
        ctx.fillStyle = '#F8F8F8';
        ctx.fillRect(w * 0.38, 214, w * 0.24, 40);
        ctx.fillStyle = '#B89470';
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.beginPath();
                ctx.arc(w * 0.22 + c * 24, 224 + r * 20, 3.5, 0, Math.PI * 2);
                ctx.arc(w * 0.68 + c * 24, 224 + r * 20, 3.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 512, height: 320, roughness: 0.48, metalness: 0.02, transparent: true });

    const matDecalBack = makeCanvasDecal('decal_back_label_mat', (ctx, w, h) => {
        ctx.fillStyle = '#FCFBF7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525964';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DIRECTIONS', 32, 58, w - 64);
        ctx.fillStyle = '#6A737D';
        ctx.font = '22px sans-serif';
        ctx.fillText('1. Clean & dry skin gently.', 32, 104, w - 64);
        ctx.fillText('2. Apply sterile pad firmly.', 32, 140, w - 64);
        ctx.fillText('3. Replace daily or if wet.', 32, 176, w - 64);
        ctx.fillStyle = '#2E333B';
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx.fillRect(48 + i * 16, 228, bw, 68);
        }
        ctx.font = '18px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOT 2026-FA-030  STERILE', w * 0.5, 326, w - 64);
    }, { width: 512, height: 384, roughness: 0.56, metalness: 0.0, transparent: true });

    const matDecalLid = makeCanvasDecal('decal_lid_badge_mat', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - 18, cy - 52, 36, 104);
        ctx.fillRect(cx - 52, cy - 18, 104, 36);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.04, transparent: true });

    const matDecalSide = makeCanvasDecal('decal_side_guide_mat', (ctx, w, h) => {
        ctx.fillStyle = '#FAF8F3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SIZES', w * 0.5, 52, w - 32);
        const widths = [110, 148, 184];
        for (let i = 0; i < 3; i++) {
            const y = 96 + i * 74;
            ctx.fillStyle = pal.fabric;
            ctx.beginPath();
            ctx.roundRect((w - widths[i]) * 0.5, y, widths[i], 38, 19);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(w * 0.5 - 22, y + 7, 44, 24);
        }
    }, { width: 256, height: 340, roughness: 0.52, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const aHex = rHex(applied.accentColor, p.trim);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
        if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(aHex);
        if (matByName.mat_box_base) matByName.mat_box_base.color.set(p.base);
        if (matByName.mat_box_metal) matByName.mat_box_metal.color.set(p.metal);
        if (matByName.mat_bandage_fabric) matByName.mat_bandage_fabric.color.set(p.fabric);
        if (matByName.mat_bandage_paper) matByName.mat_bandage_paper.color.set(p.paper);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(lHex);
            setDayEmissive(matByName.mat_status_led, lHex, 0.25);
            setNightEmissive(matByName.mat_status_led, lHex, 1.45);
        }
    });

    // Primary: stepped base plinth + recessed main box body
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.014 * S, L.baseH, L.boxD + 0.014 * S, 0.007 * S, 2, 2.35));
    const plinthMesh = markNamedPart(makeMesh('box_base_plinth', plinthGeo, matBase));
    plinthMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.bodyH, L.boxD, L.wallT, L.cavityD, 0.008 * S, { upAxis: '+y' }));
    const bodyMesh = markNamedPart(makeMesh('box_main_body', bodyGeo, matBody));
    bodyMesh.position.set(0, L.baseH - 0.006 * S + L.bodyH * 0.5, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Secondary: lower waist trim band + top lip collar
    const waistH = 0.036 * S;
    const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, waistH, L.boxD + 0.012 * S, 0.005 * S, 2, 2.3));
    const waistMesh = makeMesh('box_waist_band', waistGeo, matTrim);
    waistMesh.position.set(0, L.baseH + L.bodyH * 0.12, 0);
    animGroup.add(waistMesh);
    waistGeo.dispose();

    const rimH = 0.016 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW + 0.008 * S, rimH, L.boxD + 0.008 * S, L.wallT + 0.004 * S, rimH * 0.85, 0.004 * S, { upAxis: '+y' }));
    const rimMesh = makeMesh('box_rim_collar', rimGeo, matTrim);
    rimMesh.position.set(0, L.boxH - rimH * 0.5 + 0.002 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Front 3D medical cross badge (upper-left/center) + localized status LED (upper-right)
    const badgeY = L.baseH + L.bodyH * 0.74;
    const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.014 * S, 0.012 * S, 2, 2.3));
    const badgeFrameMesh = markNamedPart(makeMesh('box_front_badge_frame', badgeFrameGeo, matTrim));
    badgeFrameMesh.position.set(-L.boxW * 0.16, badgeY, L.boxD * 0.5 + 0.003 * S);
    animGroup.add(badgeFrameMesh);
    badgeFrameGeo.dispose();

    const cArm = 0.028 * S, cBar = 0.011 * S;
    const crossPts = [
        [-cBar, cArm], [cBar, cArm], [cBar, cBar], [cArm, cBar],
        [cArm, -cBar], [cBar, -cBar], [cBar, -cArm], [-cBar, -cArm],
        [-cBar, -cBar], [-cArm, -cBar], [-cArm, cBar], [-cBar, cBar]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
    const crossMesh = markNamedPart(makeMesh('box_front_cross', crossGeo, matBody));
    crossMesh.position.set(-L.boxW * 0.16, badgeY, L.boxD * 0.5 + 0.012 * S);
    animGroup.add(crossMesh);
    crossGeo.dispose();

    // Status LED core_pivot (localized <= 5% emissive accent)
    const ledX = L.boxW * 0.26, ledY = badgeY + 0.012 * S, ledZ = L.boxD * 0.5;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLed * 1.42, 0], [L.rLed * 1.32, 0.012 * S], [L.rLed * 0.92, 0.012 * S], [L.rLed * 0.92, 0.004 * S], [0, 0.004 * S]
    ], 14));
    const bezelMesh = makeMesh('box_status_bezel', bezelGeo, matMetal);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(ledX, ledY, ledZ - 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [ledX, ledY, ledZ + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const ledGeo = new THREE.SphereGeometry(L.rLed * 0.88, 12, 8);
    const ledMesh = markNamedPart(makeMesh('status_led_core', ledGeo, matLed, false));
    ledMesh.scale.set(1.0, 1.0, 0.52);
    corePivot.add(ledMesh);
    ledGeo.dispose();

    const ledGlassGeo = new THREE.SphereGeometry(L.rLed * 1.08, 12, 8);
    const ledGlassMesh = makeMesh('box_status_glass', ledGlassGeo, matGlass, false);
    ledGlassMesh.scale.set(1.0, 1.0, 0.55);
    ledGlassMesh.position.set(ledX, ledY, ledZ + 0.007 * S);
    animGroup.add(ledGlassMesh);
    ledGlassGeo.dispose();

    // Rear hinge hardware (back_34 craftsmanship)
    const hingeY = L.boxH - 0.004 * S;
    const hingeZ = -L.boxD * 0.5 - 0.002 * S;
    const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rHinge, -0.018 * S], [L.rHinge, 0.018 * S], [0, 0.018 * S]
    ], 12));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const kn = makeMesh(`box_rear_hinge_${tag}`, knuckleGeo, matMetal);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sx * L.boxW * 0.28, hingeY, hingeZ);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.boxW * 0.36], [L.rHinge * 0.52, -L.boxW * 0.36], [L.rHinge * 0.52, L.boxW * 0.36], [0, L.boxW * 0.36]
    ], 10);
    const pinMesh = makeMesh('box_rear_hinge_pin', pinGeo, matMetal);
    pinMesh.rotation.z = Math.PI * 0.5;
    pinMesh.position.set(0, hingeY, hingeZ);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // Interior sterile bandage packets inside recessed cavity
    const innerW = L.boxW - L.wallT * 2 - 0.014 * S;
    const innerD = L.boxD - L.wallT * 2 - 0.012 * S;
    const pktCount = 5;
    const pktD = (innerD / pktCount) * 0.72;
    const pktW = innerW * 0.88;
    const pktH = L.cavityD * 0.92;
    const pktGeo = makeRoundedBox(pktW, pktH, pktD, 0.003 * S, 1, 2.2);
    const pktFloorY = L.boxH - L.cavityD + 0.004 * S;

    for (let i = 0; i < pktCount; i++) {
        const frac = (i / (pktCount - 1)) - 0.5;
        const zPos = frac * (innerD - pktD - 0.006 * S);
        const pullLift = (i === pktCount - 1 && lidOpen > 0.12) ? (lidOpen * 0.036 * S) : ((i === pktCount - 2 && lidOpen > 0.25) ? lidOpen * 0.016 * S : 0);
        const pktMesh = markNamedPart(makeMesh(`bandage_packet_${i + 1}`, pktGeo, i % 2 === 0 ? matPaper : matFabric));
        pktMesh.position.set((rand() - 0.5) * 0.006 * S, pktFloorY + pktH * 0.5 + pullLift, zPos);
        pktMesh.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(pktMesh);
    }
    pktGeo.dispose();

    // Hinged flip-top lid (lid_pivot -> lid_offset)
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxH, -L.boxD * 0.5 + 0.004 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }, defaultOpenRatio: lidOpen
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.lidOpenRad, 0, 0] });

    const lidShellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S, L.wallT * 0.85, L.lidH * 0.62, 0.008 * S, { upAxis: '-y' }));
    const lidShellMesh = markNamedPart(makeMesh('lid_shell', lidShellGeo, matTrim));
    lidShellMesh.position.set(0, L.lidH * 0.5 - 0.002 * S, L.boxD * 0.5 - 0.004 * S);
    lidOffset.add(lidShellMesh);
    lidShellGeo.dispose();

    const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.84, 0.012 * S, L.boxD * 0.78, 0.005 * S, 2, 2.3));
    const lidCrownMesh = markNamedPart(makeMesh('lid_top_crown', lidCrownGeo, matBody));
    lidCrownMesh.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.5 - 0.004 * S);
    lidOffset.add(lidCrownMesh);
    lidCrownGeo.dispose();

    const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.016 * S, 0.022 * S, 0.006 * S, 2, 2.35));
    const thumbTabMesh = makeMesh('lid_thumb_tab', thumbTabGeo, matBody);
    thumbTabMesh.position.set(0, L.lidH * 0.32, L.boxD + 0.006 * S);
    lidOffset.add(thumbTabMesh);
    thumbTabGeo.dispose();

    // Structural hardware knob (adds/removes clasp, bumpers, side clip, hero unwrapped bandage)
    if (hasMetalHardware) {
        const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.2));
        const claspBase = markNamedPart(makeMesh('box_front_clasp_base', claspBaseGeo, matMetal));
        claspBase.position.set(0, L.boxH - 0.022 * S, L.boxD * 0.5 + 0.006 * S);
        animGroup.add(claspBase);
        claspBaseGeo.dispose();

        const claspTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.2));
        const claspTongue = makeMesh('lid_clasp_tongue', claspTongueGeo, matMetal);
        claspTongue.position.set(0, 0.008 * S, L.boxD + 0.008 * S);
        lidOffset.add(claspTongue);
        claspTongueGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.25));
        for (const [bTag, bx, bz] of [
            ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
        ]) {
            const bmp = makeMesh(`box_bumper_${bTag}`, bumperGeo, matMetal);
            bmp.position.set(bx * (L.boxW * 0.5 - 0.004 * S), L.baseH + 0.014 * S, bz * (L.boxD * 0.5 - 0.004 * S));
            animGroup.add(bmp);
        }
        bumperGeo.dispose();

        const clipPts = [
            [-L.boxW * 0.5 + 0.004 * S, L.baseH + L.bodyH * 0.78, 0],
            [-L.boxW * 0.5 - 0.018 * S, L.baseH + L.bodyH * 0.74, 0],
            [-L.boxW * 0.5 - 0.020 * S, L.baseH + L.bodyH * 0.40, 0],
            [-L.boxW * 0.5 - 0.012 * S, L.baseH + L.bodyH * 0.34, 0]
        ];
        const clipGeo = makeTaperedTube(clipPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 2.6, normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('box_side_clip', clipGeo, matMetal)));
        clipGeo.dispose();

        const stripLift = lidOpen > 0.10 ? (0.024 * S + lidOpen * 0.042 * S) : 0;
        const stripH = 0.095 * S;
        const stripY = Math.min(L.boxH - stripH * 0.5 - 0.006 * S + stripLift, L.boxH + 0.048 * S);
        const stripGeo = makeRoundedBox(0.036 * S, stripH, 0.007 * S, 0.003 * S, 1, 2.4);
        const stripMesh = markNamedPart(makeMesh('bandage_hero_strip', stripGeo, matFabric));
        stripMesh.position.set(L.boxW * 0.24, stripY, innerD * 0.30);
        stripMesh.rotation.z = lidOpen > 0.10 ? -0.14 : 0;
        animGroup.add(stripMesh);
        stripGeo.dispose();

        const padGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.005 * S, 0.002 * S, 1, 2.2);
        const padMesh = makeMesh('bandage_hero_pad', padGeo, matGauze);
        padMesh.position.set(0, 0, 0.003 * S);
        stripMesh.add(padMesh);
        padGeo.dispose();
    }

    // Surface decals (mounted on unobstructed outer faces)
    mountSurfaceDecal('decal_front_label', bodyMesh, matDecalFront, [L.boxW * 0.76, L.bodyH * 0.36], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.bodyH * 0.06], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_back_label', bodyMesh, matDecalBack, [L.boxW * 0.76, L.bodyH * 0.56], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.01 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_side_guide', bodyMesh, matDecalSide, [L.boxD * 0.68, L.bodyH * 0.52], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });
    const rLidBadge = Math.min(L.boxW * 0.34, L.boxD * 0.64);
    mountSurfaceDecal('decal_lid_top', lidCrownMesh, matDecalLid, [rLidBadge, rLidBadge], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: lidOffset
    });

    addSocket('pickup_center', animGroup, [0, L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bandage_box_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    void roleProfile;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}