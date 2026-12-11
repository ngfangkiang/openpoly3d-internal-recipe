// Asset: high_explosive_grenade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Tactical HE Grenade (Cast-Iron Ovoid Hull, Articulated Safety Spoon & Pull-Pin, Optional Arming Beacon)
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'high_explosive_grenade',
    name: 'High Explosive Grenade',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'throwable_ordnance', 'hinged_lever'],
    sceneTags: ['grenade', 'explosive', 'ordnance', 'tactical', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'hazard_yellow', 'spec_ops_black', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyStyle: { type: 'select', group: 'structure', default: 'pineapple_ribbed', options: ['pineapple_ribbed', 'smooth_tactical'] },
        hasTimerBeacon: { type: 'boolean', group: 'structure', default: true },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic HE Frag', values: { colorway: 'olive_drab', accentColor: '', bodyStyle: 'pineapple_ribbed', hasTimerBeacon: true, bodyHeight: 0.34, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert M67', values: { colorway: 'desert_tan', accentColor: '', bodyStyle: 'smooth_tactical', hasTimerBeacon: false, bodyHeight: 0.28, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Charge', values: { colorway: 'hazard_yellow', accentColor: '', bodyStyle: 'pineapple_ribbed', hasTimerBeacon: true, bodyHeight: 0.42, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Armed Night Ops', values: { colorway: 'spec_ops_black', accentColor: '#FF3B30', bodyStyle: 'pineapple_ribbed', hasTimerBeacon: true, bodyHeight: 0.36, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spec-Ops Smooth', values: { colorway: 'spec_ops_black', accentColor: '#00E5FF', bodyStyle: 'smooth_tactical', hasTimerBeacon: true, bodyHeight: 0.32, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'smoke_canister_grenade', 'concussion_flashbang', 'military_medkit_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'hazard_yellow', 'spec_ops_black', 'desert_tan'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyStyle = pick(options.bodyStyle, ['pineapple_ribbed', 'smooth_tactical'], 'pineapple_ribbed');
    const hasTimerBeacon = options.hasTimerBeacon !== undefined ? Boolean(options.hasTimerBeacon) : true;
    const bodyHeight = clamp(options.bodyHeight, 0.28, 0.42, 0.34);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyStyle, hasTimerBeacon, bodyHeight, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_drab: { shell: '#4E5D3B', band: '#E5B82E', steel: '#8E99A8', brass: '#D4A24C', rubber: '#2A2E34', led: '#FF3B30' },
        hazard_yellow: { shell: '#D9A426', band: '#2C3138', steel: '#7D8794', brass: '#C9963B', rubber: '#262A30', led: '#FF5E1A' },
        spec_ops_black: { shell: '#363C44', band: '#C93B4B', steel: '#9AA6B4', brass: '#D4A24C', rubber: '#20242A', led: '#FF3B30' },
        desert_tan: { shell: '#B89B72', band: '#C94B2B', steel: '#848C94', brass: '#D0A04A', rubber: '#34302C', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        rBelly: 0.124 * S,
        rBase: 0.072 * S,
        rNeck: 0.044 * S,
        collarH: 0.032 * S,
        fuzeH: 0.086 * S,
        rFuze: 0.036 * S,
        isPineapple: bodyStyle === 'pineapple_ribbed',
        hasTimerBeacon
    });

    const matShell = makeMat('mat_grenade_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.72, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBand = makeMat('mat_grenade_band', 'secondary_trim', {
        color: pal.band, roughness: 0.46, metalness: 0.06
    });
    const matSteel = makeMat('mat_grenade_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_grenade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_grenade_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_grenade_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.40,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLens = makeMat('mat_grenade_lens', 'glass_clear', {
        color: '#DCEEFF', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_grenade_shell) matByName.mat_grenade_shell.color.set(p.shell);
        if (matByName.mat_grenade_band) matByName.mat_grenade_band.color.set(p.band);
        if (matByName.mat_grenade_steel) matByName.mat_grenade_steel.color.set(p.steel);
        if (matByName.mat_grenade_brass) matByName.mat_grenade_brass.color.set(p.brass);
        if (matByName.mat_grenade_rubber) matByName.mat_grenade_rubber.color.set(p.rubber);
        if (matByName.mat_grenade_led) {
            matByName.mat_grenade_led.color.set(g);
            setDayEmissive(matByName.mat_grenade_led, g, 0.40);
            setNightEmissive(matByName.mat_grenade_led, g, 1.55);
        }
    });

    const evalBodyR = (y) => {
        const u = Math.max(0, Math.min(1, (y - 0.018 * S) / (L.bodyH - 0.018 * S)));
        if (u < 0.5) {
            const k = u / 0.5;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - 0.5) / 0.5;
        return L.rNeck + (L.rBelly - L.rNeck) * Math.cos(k * Math.PI * 0.5);
    };

    const basePadGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase * 1.05, 0.008 * S],
        [L.rBase * 1.04, 0.024 * S], [L.rBase * 0.88, 0.030 * S], [0, 0.030 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('grenade_base_pad', basePadGeo, matRubber)));
    basePadGeo.dispose();

    const basePlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.002 * S], [L.rBase * 0.42, 0.002 * S], [L.rBase * 0.46, 0.014 * S], [0, 0.014 * S]
    ], 12));
    animGroup.add(makeMesh('grenade_base_plug', basePlugGeo, matBrass));
    basePlugGeo.dispose();

    const hullPts = [[0, 0.016 * S], [L.rBase * 0.94, 0.016 * S]];
    for (let i = 0; i <= 14; i++) {
        const y = 0.018 * S + (i / 14) * (L.bodyH - 0.018 * S);
        hullPts.push([evalBodyR(y), y]);
    }
    hullPts.push([0, L.bodyH]);
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullPts, 24));
    const hullMesh = markNamedPart(makeMesh('grenade_main_hull', hullGeo, matShell));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const bandY0 = L.bodyH * 0.72;
    const bandY1 = L.bodyH * 0.83;
    const bandPts = [
        [evalBodyR(bandY0) - 0.004 * S, bandY0],
        [evalBodyR(bandY0) + 0.005 * S, bandY0 + 0.003 * S],
        [evalBodyR((bandY0 + bandY1) * 0.5) + 0.005 * S, (bandY0 + bandY1) * 0.5],
        [evalBodyR(bandY1) + 0.005 * S, bandY1 - 0.003 * S],
        [evalBodyR(bandY1) - 0.004 * S, bandY1]
    ];
    const bandGeo = makeLatheProfile(bandPts, 24);
    animGroup.add(markNamedPart(makeMesh('grenade_hazard_band', bandGeo, matBand)));
    bandGeo.dispose();

    if (L.isPineapple) {
        const ringFracs = [0.22, 0.40, 0.58, 0.70];
        for (let ri = 0; ri < ringFracs.length; ri++) {
            const ry = L.bodyH * ringFracs[ri];
            const rr = evalBodyR(ry);
            const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rr - 0.004 * S, ry - 0.009 * S],
                [rr + 0.008 * S, ry - 0.005 * S],
                [rr + 0.008 * S, ry + 0.005 * S],
                [rr - 0.004 * S, ry + 0.009 * S]
            ], 20));
            animGroup.add(makeMesh(`grenade_frag_ring_${ri + 1}`, rGeo, matShell));
            rGeo.dispose();
        }

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.4));
        const lugLats = [0.31, 0.49, 0.64];
        for (let li = 0; li < lugLats.length; li++) {
            const ly = L.bodyH * lugLats[li];
            const lr = evalBodyR(ly);
            const tilt = li === 0 ? 0.24 : (li === 2 ? -0.32 : 0);
            for (let ci = 0; ci < 8; ci++) {
                const ang = (ci / 8) * Math.PI * 2 + Math.PI * 0.125;
                const lug = makeMesh(`grenade_frag_lug_${li + 1}_${ci + 1}`, lugGeo, matShell);
                lug.position.set(Math.sin(ang) * (lr - 0.001 * S), ly, Math.cos(ang) * (lr - 0.001 * S));
                lug.rotation.order = 'YXZ';
                lug.rotation.set(tilt, ang, 0);
                animGroup.add(lug);
            }
        }
        lugGeo.dispose();
    } else {
        for (const [si, yStart, yEnd] of [[1, 0.14, 0.26], [2, 0.56, 0.66]]) {
            const sy0 = L.bodyH * yStart;
            const sy1 = L.bodyH * yEnd;
            const sleeveGeo = makeLatheProfile([
                [evalBodyR(sy0) - 0.003 * S, sy0],
                [evalBodyR(sy0) + 0.006 * S, sy0 + 0.004 * S],
                [evalBodyR(sy1) + 0.006 * S, sy1 - 0.004 * S],
                [evalBodyR(sy1) - 0.003 * S, sy1]
            ], 24);
            animGroup.add(makeMesh(`grenade_grip_sleeve_${si}`, sleeveGeo, matRubber));
            sleeveGeo.dispose();
        }

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const ry = L.bodyH * (0.18 + (k / 6) * 0.52);
                const rr = evalBodyR(ry) + 0.004 * S;
                ribPts.push([Math.sin(ang) * rr, ry, Math.cos(ang) * rr]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 10, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`grenade_tactical_rib_${i + 1}`, ribGeo, matSteel));
            ribGeo.dispose();
        }

        const sideRecessGeo = makeRecessedPanel(0.018 * S, 0.088 * S, 0.044 * S, 0.005 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' });
        for (const sgn of [-1, 1]) {
            const panel = makeMesh(`grenade_side_grip_${sgn > 0 ? 'l' : 'r'}`, sideRecessGeo, matRubber);
            panel.position.set(sgn * (L.rBelly - 0.002 * S), L.bodyH * 0.44, 0);
            if (sgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }
        sideRecessGeo.dispose();
    }

    const neckY = L.bodyH - 0.008 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckY],
        [L.rNeck * 1.32, neckY],
        [L.rNeck * 1.36, neckY + L.collarH * 0.40],
        [L.rNeck * 1.18, neckY + L.collarH * 0.72],
        [L.rNeck * 1.24, neckY + L.collarH],
        [0, neckY + L.collarH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('grenade_neck_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const bolt = makeMesh(`grenade_collar_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(a) * L.rNeck * 1.28, neckY + L.collarH * 0.42, Math.sin(a) * L.rNeck * 1.28);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const fuzeBaseY = neckY + L.collarH - 0.004 * S;
    const fuzeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFuze * 1.95, L.fuzeH * 0.78, L.rFuze * 1.65, 0.008 * S, 2, 2.3));
    const fuzeBody = markNamedPart(makeMesh('grenade_fuze_housing', fuzeBodyGeo, matSteel));
    fuzeBody.position.set(0, fuzeBaseY + L.fuzeH * 0.38, 0);
    animGroup.add(fuzeBody);
    fuzeBodyGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, fuzeBaseY + L.fuzeH * 0.72],
        [L.rFuze * 0.82, fuzeBaseY + L.fuzeH * 0.72],
        [L.rFuze * 0.76, fuzeBaseY + L.fuzeH * 0.92],
        [L.rFuze * 0.56, fuzeBaseY + L.fuzeH],
        [0, fuzeBaseY + L.fuzeH]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('grenade_top_cap', topCapGeo, matBrass)));
    topCapGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.009 * S, 0.003 * S, 1, 2.3));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`grenade_hinge_ear_${sgn > 0 ? 'f' : 'b'}`, earGeo, matSteel);
        ear.position.set(L.rFuze * 0.94, fuzeBaseY + L.fuzeH * 0.56, sgn * 0.018 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const axleGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.052 * S, 8);
    axleGeo.rotateX(Math.PI * 0.5);
    const hingeAxle = makeMesh('grenade_hinge_axle', axleGeo, matBrass);
    hingeAxle.position.set(L.rFuze * 0.98, fuzeBaseY + L.fuzeH * 0.56, 0);
    animGroup.add(hingeAxle);
    axleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rFuze * 0.98, fuzeBaseY + L.fuzeH * 0.56, 0], {
        role: 'hinge_lever', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-48, 0] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const px0 = L.rFuze * 0.98;
    const py0 = fuzeBaseY + L.fuzeH * 0.56;
    const spoonPts = [
        [-0.032 * S, 0.022 * S, 0],
        [-0.002 * S, 0.024 * S, 0],
        [0.022 * S, 0.006 * S, 0]
    ];
    for (let k = 0; k <= 8; k++) {
        const frac = k / 8;
        const wy = L.bodyH * (0.94 - frac * 0.68);
        const wx = evalBodyR(wy) + 0.022 * S + (frac === 1 ? 0.014 * S : 0);
        spoonPts.push([wx - px0, wy - py0, 0]);
    }
    const spoonGeo = bakeConvexEdgeHighlight(makeTaperedTube(spoonPts, 0.016 * S, 16, 8, {
        profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
    }));
    leverOffset.add(markNamedPart(makeMesh('grenade_safety_spoon', spoonGeo, matSteel)));
    spoonGeo.dispose();

    const spinePts = spoonPts.slice(2, 9).map(([x, y, z]) => [x + 0.005 * S, y, z]);
    const spineGeo = makeTaperedTube(spinePts, 0.004 * S, 10, 6, { profile: 'd_trim' });
    leverOffset.add(makeMesh('grenade_spoon_spine', spineGeo, matBrass));
    spineGeo.dispose();

    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [-L.rFuze * 0.92, fuzeBaseY + L.fuzeH * 0.40, 0], {
        role: 'pull_pin', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.08 * S, 0] }
    }));
    const pinOffset = makeOffsetGroup(pinPivot, 'pin_offset', { rot: [0, 0, 0.35], pos: [0, 0, 0] });

    const pinShaftGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, L.rFuze * 2.15, 8);
    pinShaftGeo.rotateZ(Math.PI * 0.5);
    const pinShaft = makeMesh('grenade_cotter_pin', pinShaftGeo, matBrass);
    pinShaft.position.set(L.rFuze * 0.92, 0, 0);
    pinOffset.add(pinShaft);
    pinShaftGeo.dispose();

    const rRing = 0.044 * S;
    const pullRingGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 10, 22);
    const pullRing = markNamedPart(makeMesh('grenade_pull_ring', pullRingGeo, matBrass));
    pullRing.position.set(-rRing + 0.004 * S, 0, 0);
    pinOffset.add(pullRing);
    pullRingGeo.dispose();

    const ringSleeveGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.3);
    const ringSleeve = makeMesh('grenade_pin_collar', ringSleeveGeo, matSteel);
    ringSleeve.position.set(-0.004 * S, 0, 0);
    pinOffset.add(ringSleeve);
    ringSleeveGeo.dispose();

    if (L.hasTimerBeacon) {
        const bY = L.bodyH * 0.86;
        const bAng = -0.68;
        const bR = evalBodyR(bY) + 0.006 * S;
        const beaconGroup = makeOffsetGroup(animGroup, 'grenade_beacon_mount', {
            rot: [-0.36, bAng, 0],
            pos: [Math.sin(bAng) * bR, bY, Math.cos(bAng) * bR]
        });

        const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.048 * S, 0.042 * S, 0.022 * S, 0.007 * S, 0.008 * S, 0.003 * S));
        beaconGroup.add(markNamedPart(makeMesh('grenade_beacon_bezel', bezelGeo, matSteel)));
        bezelGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', beaconGroup, [0, 0, 0.008 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
        ledGeo.scale(1.0, 1.0, 0.55);
        corePivot.add(markNamedPart(makeMesh('grenade_timer_led', ledGeo, matLed, false)));
        ledGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.015 * S, 12, 8);
        lensGeo.scale(1.0, 1.0, 0.62);
        corePivot.add(makeMesh('grenade_timer_lens', lensGeo, matLens, false));
        lensGeo.dispose();
    }

    const rearPlateY = L.bodyH * 0.48;
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.3));
    const rearPlate = markNamedPart(makeMesh('grenade_rear_spec_plate', rearPlateGeo, matSteel));
    rearPlate.position.set(0, rearPlateY, -(evalBodyR(rearPlateY) + 0.001 * S));
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
    for (const [ri, rx, ry] of [[1, -0.024, 0.014], [2, 0.024, 0.014], [3, -0.024, -0.014], [4, 0.024, -0.014]]) {
        const riv = makeMesh(`grenade_rear_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(rx * S, rearPlateY + ry * S, -(evalBodyR(rearPlateY) + 0.006 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const matStencil = makeCanvasDecal('mat_grenade_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5B82E';
        ctx2d.fillRect(10, 8, w - 20, 14);
        ctx2d.fillRect(10, h - 22, w - 20, 14);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HE-M67', w * 0.5, h * 0.44, w - 28);
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillStyle = '#E5B82E';
        ctx2d.fillText('LOT 09 // COMP B', w * 0.5, h * 0.74, w - 28);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.08 });
    mountSurfaceDecal('grenade_front_stencil', hullMesh, matStencil, [0.096 * S, 0.048 * S], {
        face: '+z',
        surfaceOffset: (L.isPineapple ? 0.010 : 0.005) * S,
        conformToSurface: 'auto',
        offsetUV: [0, 0.01 * S],
        parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('fuse_fx', animGroup, [0, fuzeBaseY + L.fuzeH + 0.006 * S, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grenade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}