// Asset: smoke_signal_canister | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: Stepped lathe canister, 4-port machined vent crown, articulated striker spoon & pull-ring, 512px hazard stencil, rear pressure gauge & belt clip.

export const meta = {
    id: 'smoke_signal_canister',
    name: 'Smoke Signal Canister',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_signal', 'smoke_emitter'],
    sceneTags: ['smoke', 'signal', 'canister', 'tactical', 'rescue', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'marine_yellow', 'arctic_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasPullPin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Signal Canister', values: { colorway: 'rescue_orange', accentColor: '', canisterHeight: 0.36, hasSafetyCage: true, hasPullPin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Smoke Pod', values: { colorway: 'tactical_olive', accentColor: '', canisterHeight: 0.28, hasSafetyCage: false, hasPullPin: true, nightMode: false, scale: 0.84 } },
        grand_max: { label: 'Heavy Drop-Zone Beacon', values: { colorway: 'marine_yellow', accentColor: '', canisterHeight: 0.44, hasSafetyCage: true, hasPullPin: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Extraction Flare', values: { colorway: 'arctic_blue', accentColor: '#00E5FF', canisterHeight: 0.38, hasSafetyCage: true, hasPullPin: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Tactical Smoke', values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', canisterHeight: 0.32, hasSafetyCage: false, hasPullPin: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_flare_gun', 'emergency_medkit_case', 'field_radio_transceiver', 'parachute_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'marine_yellow', 'arctic_blue'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.28, 0.44, 0.36);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasPullPin = options.hasPullPin !== undefined ? Boolean(options.hasPullPin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasSafetyCage, hasPullPin, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        rescue_orange: { body: '#D95B2B', band: '#FFF2D6', rubber: '#2F353E', steel: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C' },
        tactical_olive: { body: '#4A5D3F', band: '#E2C285', rubber: '#2A2F36', steel: '#8E99A8', brass: '#C49A45', glow: '#FF3B6B' },
        marine_yellow: { body: '#E0A82E', band: '#2B313A', rubber: '#2E343D', steel: '#C2CDD8', brass: '#D4A24C', glow: '#FF9E2C' },
        arctic_blue: { body: '#2F6FD6', band: '#EEF5FB', rubber: '#333B47', steel: '#CAD5E0', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyH = canisterHeight * S;
    const footH = 0.036 * S;
    const fuseH = 0.078 * S;
    const rBody = 0.092 * S;
    const rFuse = 0.056 * S;
    const L = strictLayout({
        S,
        rBody,
        rFuse,
        footH,
        bodyH,
        fuseH,
        totalH: bodyH + fuseH,
        bandY0: footH + (bodyH - footH) * 0.56,
        bandY1: footH + (bodyH - footH) * 0.72
    });

    const matBody = makeMat('mat_canister_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matBand = makeMat('mat_canister_band', 'cloth_accent', {
        color: pal.band, roughness: 0.52, metalness: 0.08
    });
    const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLens = makeMat('mat_canister_lens', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_canister_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
        if (matByName.mat_canister_band) matByName.mat_canister_band.color.set(p.band);
        if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
        if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.steel);
        if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
        if (matByName.mat_canister_glow) {
            matByName.mat_canister_glow.color.set(g);
            setDayEmissive(matByName.mat_canister_glow, g, 0.30);
            setNightEmissive(matByName.mat_canister_glow, g, 1.55);
        }
    });

    // 1. Primary Base Foot & Pressurized Canister Hull
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 0.90, 0], [L.rBody * 1.04, 0.009 * S],
        [L.rBody * 1.04, L.footH * 0.78], [L.rBody * 0.96, L.footH], [0, L.footH]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('canister_base_foot', footGeo, matRubber)));
    footGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rBody * 0.96, L.footH - 0.008 * S],
        [L.rBody * 1.02, L.footH + 0.012 * S],
        [L.rBody, L.footH + 0.024 * S],
        [L.rBody * 0.97, L.bodyH * 0.42],
        [L.rBody, L.bodyH * 0.56],
        [L.rBody, L.bodyH - 0.036 * S],
        [L.rBody * 1.02, L.bodyH - 0.022 * S],
        [L.rBody * 0.92, L.bodyH - 0.006 * S],
        [L.rFuse * 1.12, L.bodyH],
        [0, L.bodyH]
    ], 24));
    const mainBody = markNamedPart(makeMesh('canister_main_body', bodyGeo, matBody));
    animGroup.add(mainBody);
    bodyGeo.dispose();

    // High-contrast stepped signal band
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.bandY0],
        [L.rBody + 0.005 * S, L.bandY0 + 0.004 * S],
        [L.rBody + 0.005 * S, L.bandY1 - 0.004 * S],
        [L.rBody * 0.96, L.bandY1]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('canister_signal_band', bandGeo, matBand)));
    bandGeo.dispose();

    // Rolled metal shoulder crimp ring
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFuse * 1.02, L.bodyH - 0.014 * S],
        [L.rBody * 0.96, L.bodyH - 0.014 * S],
        [L.rBody * 0.96, L.bodyH - 0.003 * S],
        [L.rFuse * 1.18, L.bodyH + 0.006 * S],
        [L.rFuse * 1.02, L.bodyH + 0.006 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('canister_shoulder_crimp', shoulderGeo, matSteel)));
    shoulderGeo.dispose();

    // 2. Machined Fuse Head, 4-Port Smoke Vent Crown & Core Beacon
    const fuseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.008 * S],
        [L.rFuse * 1.14, L.bodyH - 0.008 * S],
        [L.rFuse * 1.14, L.bodyH + L.fuseH * 0.24],
        [L.rFuse * 0.92, L.bodyH + L.fuseH * 0.34],
        [L.rFuse * 0.92, L.bodyH + L.fuseH * 0.66],
        [L.rFuse * 1.06, L.bodyH + L.fuseH * 0.74],
        [L.rFuse * 0.98, L.totalH],
        [0, L.totalH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_fuse_head', fuseGeo, matSteel)));
    fuseGeo.dispose();

    const strikerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.totalH - 0.006 * S],
        [L.rFuse * 0.48, L.totalH - 0.006 * S],
        [L.rFuse * 0.44, L.totalH + 0.014 * S],
        [L.rFuse * 0.32, L.totalH + 0.018 * S],
        [0, L.totalH + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('canister_striker_cap', strikerCapGeo, matBrass)));
    strikerCapGeo.dispose();

    // 4 machined smoke vent ports on top crown (for crisp top-down readability)
    const rVent = 0.013 * S;
    const ventRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rVent * 0.58, 0], [rVent, 0], [rVent, 0.010 * S],
        [rVent * 0.72, 0.012 * S], [rVent * 0.58, 0.010 * S]
    ], 12));
    const ventCoreGeo = new THREE.CylinderGeometry(rVent * 0.56, rVent * 0.56, 0.008 * S, 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const vx = Math.cos(ang) * L.rFuse * 0.68;
        const vz = Math.sin(ang) * L.rFuse * 0.68;
        const vRing = makeMesh(`canister_vent_nozzle_${i + 1}`, ventRingGeo, matSteel);
        vRing.position.set(vx, L.totalH - 0.003 * S, vz);
        animGroup.add(vRing);
        const vCore = makeMesh(`canister_vent_core_${i + 1}`, ventCoreGeo, matRubber);
        vCore.position.set(vx, L.totalH - 0.001 * S, vz);
        animGroup.add(vCore);
    }
    ventRingGeo.dispose();
    ventCoreGeo.dispose();

    // Core Pivot: localized emissive beacon ring + 3 status pips (<= 10% emissive area)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH + L.fuseH * 0.50, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconRingGeo = new THREE.TorusGeometry(L.rFuse * 0.96, 0.0055 * S, 8, 20);
    beaconRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('canister_beacon_ring', beaconRingGeo, matGlow, false)));
    beaconRingGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i - 1) * 0.36;
        const led = makeMesh(`canister_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.sin(a) * (L.rFuse * 1.08), -L.fuseH * 0.34, Math.cos(a) * (L.rFuse * 1.08));
        corePivot.add(led);
    }
    ledGeo.dispose();

    // 3. Front 512px Hazard & Tactical Stencil Decal (+Z)
    const matStencil = makeCanvasDecal('mat_canister_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#E0A82E';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        // Top hazard chevron bar
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.fillRect(22, 22, w - 44, 34);
        ctx2d.fillStyle = '#1E232B';
        for (let sx = -20; sx < w; sx += 38) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 56);
            ctx2d.lineTo(sx + 18, 22);
            ctx2d.lineTo(sx + 34, 22);
            ctx2d.lineTo(sx + 16, 56);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMOKE', w * 0.5, h * 0.50, w - 64);

        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('M18-SIG // MK4', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

    const frontPlateGeo = makeRoundedBox(0.096 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    const frontPlate = markNamedPart(makeMesh('canister_front_plate', frontPlateGeo, matRubber));
    frontPlate.position.set(0, L.footH + (L.bandY0 - L.footH) * 0.52, L.rBody - 0.002 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    mountSurfaceDecal('canister_hazard_stencil', frontPlate, matStencil, [0.088 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Back-3/4 Polish: Heavy Belt Clip & Recessed Pressure Gauge (-Z)
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S],
        [0.010 * S, 0.026 * S], [0.010 * S, 0.088 * S],
        [0.024 * S, 0.096 * S], [0.018 * S, 0.112 * S], [0, 0.100 * S]
    ], 0.036 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    const beltClip = markNamedPart(makeMesh('canister_belt_clip', clipGeo, matSteel));
    beltClip.rotation.y = Math.PI;
    beltClip.position.set(0, L.footH + (L.bodyH - L.footH) * 0.42, -L.rBody + 0.004 * S);
    animGroup.add(beltClip);
    clipGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [ri, rx] of [[1, -0.010 * S], [2, 0.010 * S]]) {
        const riv = makeMesh(`canister_clip_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(rx, L.footH + (L.bodyH - L.footH) * 0.42 + 0.098 * S, -L.rBody - 0.004 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const gaugePanelGeo = makeRecessedPanel(0.052 * S, 0.052 * S, 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const gaugeHousing = markNamedPart(makeMesh('canister_pressure_gauge', gaugePanelGeo, matSteel));
    gaugeHousing.position.set(0, L.footH + (L.bodyH - L.footH) * 0.24, -L.rBody - 0.001 * S);
    animGroup.add(gaugeHousing);
    gaugePanelGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_canister_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3B8C5A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E232B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.48, cy - r * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    mountSurfaceDecal('canister_gauge_dial', gaugeHousing, matGaugeDial, [0.032 * S, 0.032 * S], {
        face: '-z', shape: 'circle', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.004 * S, 14);
    lensGeo.rotateX(Math.PI * 0.5);
    const gaugeLens = makeMesh('canister_gauge_lens', lensGeo, matLens, false);
    gaugeLens.position.set(0, L.footH + (L.bodyH - L.footH) * 0.24, -L.rBody - 0.009 * S);
    animGroup.add(gaugeLens);
    lensGeo.dispose();

    // 5. Optional Protective Safety Cage & Bumper Ribs (hasSafetyCage)
    if (hasSafetyCage) {
        const upperRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody * 0.94, L.bodyH - 0.038 * S],
            [L.rBody + 0.012 * S, L.bodyH - 0.034 * S],
            [L.rBody + 0.012 * S, L.bodyH - 0.016 * S],
            [L.rBody * 0.94, L.bodyH - 0.012 * S]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('canister_upper_bumper', upperRingGeo, matRubber)));
        upperRingGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rRib = L.rBody + 0.008 * S;
            const ribPts = [
                [c * rRib, L.footH * 0.72, s * rRib],
                [c * rRib, L.bodyH * 0.50, s * rRib],
                [c * rRib, L.bodyH - 0.024 * S, s * rRib]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`canister_bumper_rib_${i + 1}`, ribGeo, matRubber));
            ribGeo.dispose();

            const bolt = makeMesh(`canister_cage_bolt_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(c * (L.rBody + 0.011 * S), L.bodyH - 0.025 * S, s * (L.rBody + 0.011 * S));
            bolt.rotation.y = Math.atan2(c, s);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // 6. Optional Articulated Striker Spoon & Pull-Ring (hasPullPin)
    if (hasPullPin) {
        const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', animGroup, [L.rFuse * 0.96, L.totalH - 0.010 * S, 0], {
            role: 'safety_lever', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-45, 0] }
        }));

        const spoonLen = Math.min(L.bodyH * 0.62, 0.22 * S);
        const spoonOutX = (L.rBody - L.rFuse * 0.96) + 0.022 * S;
        const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0.014 * S],
            [0.018 * S, 0.014 * S],
            [spoonOutX + 0.010 * S, -0.026 * S],
            [spoonOutX + 0.014 * S, -spoonLen],
            [spoonOutX, -spoonLen - 0.012 * S],
            [spoonOutX - 0.004 * S, -0.032 * S],
            [0.004 * S, 0.002 * S],
            [-0.028 * S, 0.002 * S]
        ], 0.030 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }));
        spoonPivot.add(markNamedPart(makeMesh('canister_striker_spoon', spoonGeo, matSteel)));
        spoonGeo.dispose();

        const hingeGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.042 * S, 0.004 * S, 2, 2.3);
        const hinge = makeMesh('canister_spoon_hinge', hingeGeo, matBrass);
        hinge.position.set(L.rFuse * 0.90, L.totalH - 0.012 * S, 0);
        animGroup.add(hinge);
        hingeGeo.dispose();

        const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [-L.rFuse * 0.96, L.bodyH + L.fuseH * 0.72, 0], {
            role: 'pull_pin', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-0.08 * S, 0] }, slideAxis: [-1, 0, 0]
        }));

        const pinRodGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.046 * S, 8);
        pinRodGeo.rotateZ(Math.PI * 0.5);
        const pinRod = makeMesh('canister_cotter_pin', pinRodGeo, matBrass);
        pinRod.position.set(-0.008 * S, 0, 0);
        pinPivot.add(pinRod);
        pinRodGeo.dispose();

        const rPullRing = 0.030 * S;
        const ringGeo = new THREE.TorusGeometry(rPullRing, 0.0055 * S, 8, 18);
        const pullRing = markNamedPart(makeMesh('canister_pull_ring', ringGeo, matBrass));
        pullRing.position.set(-0.028 * S - rPullRing * 0.85, -0.008 * S, 0);
        pullRing.rotation.set(0, 0.25, 0.35);
        pinPivot.add(pullRing);
        ringGeo.dispose();

        const tabGeo = makeRoundedBox(0.014 * S, 0.040 * S, 0.022 * S, 0.004 * S, 2, 2.3);
        const pullTab = makeMesh('canister_pull_tab', tabGeo, matBand);
        pullTab.position.set(-0.028 * S - rPullRing * 1.55, -0.028 * S, 0);
        pullTab.rotation.z = -0.22;
        pinPivot.add(pullTab);
        tabGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('custom_smoke_vent', animGroup, [0, L.totalH + 0.016 * S, 0], [0, 0, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_canister_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}