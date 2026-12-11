// Asset: hollow_fiber_water_filter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Portable 0.1-micron hollow-fiber ultrafiltration water filter with visible capillary bundle, hinged dust cap & carabiner kit.
export const meta = {
    id: 'hollow_fiber_water_filter',
    name: 'Hollow Fiber Water Filter',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'survival_gear', 'water_purifier'],
    sceneTags: ['water_filter', 'hollow_fiber', 'survival', 'camping', 'outdoor', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_blue', options: ['alpine_blue', 'ranger_olive', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        capOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCarabinerKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Trail Filter',
            values: { colorway: 'alpine_blue', accentColor: '', bodyHeight: 0.36, capOpen: 0.0, hasCarabinerKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Pocket Mini',
            values: { colorway: 'ranger_olive', accentColor: '', bodyHeight: 0.28, capOpen: 0.0, hasCarabinerKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Rescue Filter',
            values: { colorway: 'rescue_amber', accentColor: '', bodyHeight: 0.46, capOpen: 0.25, hasCarabinerKit: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'UV-C Night Sterilizer',
            values: { colorway: 'alpine_blue', accentColor: '#00E5FF', bodyHeight: 0.38, capOpen: 0.75, hasCarabinerKit: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Tactical Straw',
            values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bodyHeight: 0.32, capOpen: 1.0, hasCarabinerKit: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['collapsible_squeeze_pouch', 'titanium_camp_canteen', 'solar_trail_lantern', 'emergency_first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_blue', 'ranger_olive', 'rescue_amber'], 'alpine_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.28, 0.46, 0.36);
    const capOpen = clamp(options.capOpen, 0.0, 1.0, 0.0);
    const hasCarabinerKit = options.hasCarabinerKit !== undefined ? Boolean(options.hasCarabinerKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, capOpen, hasCarabinerKit, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        alpine_blue: { primary: '#2F6FD6', trim: '#343B44', metal: '#B8C4D0', led: '#00E5FF', cord: '#E06C2B', potting: '#5CA9C9' },
        ranger_olive: { primary: '#3B8C5A', trim: '#2E343B', metal: '#9AA6B2', led: '#38F29A', cord: '#C9A24C', potting: '#4B8E7A' },
        rescue_amber: { primary: '#D97B29', trim: '#2D323A', metal: '#C4CDD6', led: '#FF9E2C', cord: '#2F6FD6', potting: '#639BB5' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_blue;
    const ledHex = resolveHex(accentColor, pal.led);

    const baseH = 0.052 * S;
    const lowerCuffH = 0.072 * S;
    const winH = bodyHeight * S * 0.50;
    const upperDomeH = 0.074 * S;
    const nozzleH = 0.076 * S;
    const yWinBot = baseH + lowerCuffH;
    const yWinTop = yWinBot + winH;
    const yShoulderTop = yWinTop + upperDomeH;
    const totalH = yShoulderTop + nozzleH;

    const L = strictLayout({
        S,
        rBody: 0.088 * S,
        rFoot: 0.082 * S,
        rChamber: 0.077 * S,
        rNeck: 0.048 * S,
        rNozzle: 0.022 * S,
        rFiberStrand: 0.0095 * S,
        rCaraWire: 0.0075 * S,
        baseH,
        lowerCuffH,
        winH,
        upperDomeH,
        nozzleH,
        yWinBot,
        yWinTop,
        yShoulderTop,
        hingeY: yShoulderTop + 0.016 * S,
        totalH
    });

    const matPrimary = makeMat('mat_filter_body', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_filter_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_filter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_filter_chamber', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matFiber = makeMat('mat_hollow_fibers', 'cloth_accent', {
        color: '#F4F7FA', roughness: 0.52, metalness: 0.0
    });
    const matPotting = makeMat('mat_resin_potting', 'secondary_trim', {
        color: pal.potting, roughness: 0.18, metalness: 0.06
    });
    const matSilicone = makeMat('mat_bite_nozzle', 'cloth_accent', {
        color: '#DCE5EE', roughness: 0.68, metalness: 0.0
    });
    const matCord = makeMat('mat_paracord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_uv_led_ring', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('decal_filter_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('0.1 µm', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HOLLOW FIBER', w * 0.5, h * 0.62, w - 44);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('▲ FLOW · 100K L', w * 0.5, h * 0.85, w - 44);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: false });

    const matBackDecal = makeCanvasDecal('decal_filter_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BACKFLUSH ↕', w * 0.5, h * 0.48, w - 32);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('28mm THREAD', w * 0.5, h * 0.78, w - 32);
    }, { width: 256, height: 128, roughness: 0.40, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_blue;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_filter_body) matByName.mat_filter_body.color.set(p.primary);
        if (matByName.mat_filter_rubber) matByName.mat_filter_rubber.color.set(p.trim);
        if (matByName.mat_filter_metal) matByName.mat_filter_metal.color.set(p.metal);
        if (matByName.mat_paracord) matByName.mat_paracord.color.set(p.cord);
        if (matByName.mat_resin_potting) matByName.mat_resin_potting.color.set(p.potting);
        if (matByName.mat_uv_led_ring) {
            matByName.mat_uv_led_ring.color.set(g);
            setDayEmissive(matByName.mat_uv_led_ring, g, 0.28);
            setNightEmissive(matByName.mat_uv_led_ring, g, 1.45);
        }
    });

    // 1. Bottom Intake Base Foot & Threaded Coupler
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.88, 0],
        [L.rFoot, 0.010 * S],
        [L.rFoot, L.baseH - 0.010 * S],
        [L.rFoot * 0.92, L.baseH],
        [0, L.baseH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('filter_intake_base', footGeo, matTrim)));
    footGeo.dispose();

    const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rFoot * 1.04, 0.012 * S],
        [L.rFoot * 1.04, 0.032 * S],
        [L.rFoot * 0.96, 0.038 * S],
        [0, 0.038 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('filter_thread_coupler', couplerGeo, matMetal)));
    couplerGeo.dispose();

    // 6 Scalloped Rubber Grip Lugs on Base
    const gripLugGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const lug = makeMesh(`base_grip_lug_${i + 1}`, gripLugGeo, matTrim);
        lug.position.set(Math.cos(ang) * (L.rFoot + 0.003 * S), 0.024 * S, Math.sin(ang) * (L.rFoot + 0.003 * S));
        lug.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(lug);
    }
    gripLugGeo.dispose();

    // 2. Lower Molded Housing Cuff
    const lowerCuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rBody * 0.96, L.baseH - 0.008 * S],
        [L.rBody, L.baseH + 0.010 * S],
        [L.rBody, L.yWinBot - 0.008 * S],
        [L.rBody * 0.94, L.yWinBot],
        [0, L.yWinBot]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('filter_lower_housing', lowerCuffGeo, matPrimary)));
    lowerCuffGeo.dispose();

    // Front Spec Boss & Rear Backflush Boss + Surface Decals
    const frontBossGeo = makeRoundedBox(L.rBody * 0.96, 0.056 * S, 0.024 * S, 0.006 * S, 2, 2.3);
    const frontBoss = markNamedPart(makeMesh('filter_front_badge_boss', frontBossGeo, matTrim));
    frontBoss.position.set(0, L.baseH + L.lowerCuffH * 0.48, L.rBody * 0.94);
    animGroup.add(frontBoss);
    frontBossGeo.dispose();
    mountSurfaceDecal('filter_spec_decal', frontBoss, matSpecDecal, [L.rBody * 0.84, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearBossGeo = makeRoundedBox(L.rBody * 0.78, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.3);
    const rearBoss = markNamedPart(makeMesh('filter_rear_badge_boss', rearBossGeo, matTrim));
    rearBoss.position.set(0, L.baseH + L.lowerCuffH * 0.48, -L.rBody * 0.93);
    animGroup.add(rearBoss);
    rearBossGeo.dispose();
    mountSurfaceDecal('filter_back_decal', rearBoss, matBackDecal, [L.rBody * 0.66, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Central Translucent Inspection Chamber & Opaque Hollow-Fiber Capillary Bundle
    const chamberGeo = makeLatheProfile([
        [0, L.yWinBot - 0.006 * S],
        [L.rChamber, L.yWinBot - 0.006 * S],
        [L.rChamber, L.yWinTop + 0.006 * S],
        [0, L.yWinTop + 0.006 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('filter_clear_chamber', chamberGeo, matGlass, false)));
    chamberGeo.dispose();

    const potBotGeo = makeLatheProfile([
        [0, L.yWinBot - 0.004 * S],
        [L.rChamber * 0.90, L.yWinBot - 0.004 * S],
        [L.rChamber * 0.90, L.yWinBot + 0.018 * S],
        [0, L.yWinBot + 0.018 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('filter_potting_bottom', potBotGeo, matPotting)));
    potBotGeo.dispose();

    const potTopGeo = makeLatheProfile([
        [0, L.yWinTop - 0.018 * S],
        [L.rChamber * 0.90, L.yWinTop - 0.018 * S],
        [L.rChamber * 0.90, L.yWinTop + 0.004 * S],
        [0, L.yWinTop + 0.004 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('filter_potting_top', potTopGeo, matPotting)));
    potTopGeo.dispose();

    const coreSpindleGeo = makeLatheProfile([
        [0, L.yWinBot + 0.010 * S],
        [L.rChamber * 0.22, L.yWinBot + 0.010 * S],
        [L.rChamber * 0.22, L.yWinTop - 0.010 * S],
        [0, L.yWinTop - 0.010 * S]
    ], 10);
    animGroup.add(makeMesh('filter_center_spindle', coreSpindleGeo, matPotting));
    coreSpindleGeo.dispose();

    // 12 Individual Opaque Hollow-Fiber Membrane Capillary Bundles
    const fiberRings = [
        { count: 8, rad: L.rChamber * 0.62, twist: 0.28 },
        { count: 4, rad: L.rChamber * 0.34, twist: -0.22 }
    ];
    let fiberIdx = 0;
    for (const ring of fiberRings) {
        for (let i = 0; i < ring.count; i++) {
            fiberIdx++;
            const a0 = (i / ring.count) * Math.PI * 2;
            const pts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = (L.yWinBot + 0.010 * S) + t * (L.winH - 0.020 * S);
                const ang = a0 + Math.sin(t * Math.PI) * ring.twist;
                const rad = ring.rad * (1.0 - 0.06 * Math.sin(t * Math.PI));
                pts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
            }
            const fGeo = makeTaperedTube(pts, L.rFiberStrand, 8, 6, { profile: 'round', capEnds: true });
            animGroup.add(makeMesh(`hollow_fiber_strand_${fiberIdx}`, fGeo, matFiber));
            fGeo.dispose();
        }
    }

    // 4. Upper Shoulder Dome & Localized UV-C Status LED Ring
    const upperDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yWinTop - 0.006 * S],
        [L.rBody * 0.94, L.yWinTop - 0.006 * S],
        [L.rBody, L.yWinTop + 0.010 * S],
        [L.rBody * 0.96, L.yWinTop + L.upperDomeH * 0.56],
        [L.rNeck * 1.18, L.yShoulderTop - 0.006 * S],
        [L.rNeck, L.yShoulderTop],
        [0, L.yShoulderTop]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('filter_upper_dome', upperDomeGeo, matPrimary)));
    upperDomeGeo.dispose();

    const ledRingGeo = makeLatheProfile([
        [L.rBody * 0.96, L.yWinTop + 0.006 * S],
        [L.rBody * 1.025, L.yWinTop + 0.010 * S],
        [L.rBody * 1.025, L.yWinTop + 0.022 * S],
        [L.rBody * 0.96, L.yWinTop + 0.026 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('filter_uv_led_ring', ledRingGeo, matLed, false)));
    ledRingGeo.dispose();

    // 5. 4 Protective Frame Bumper Ribs + Stainless Bolts (Staggered at 45° + 90°k)
    const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.010 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const rRib = L.rBody * 1.035;
        const ribPts = [
            [cx * (L.rBody * 0.92), L.yWinBot - 0.024 * S, cz * (L.rBody * 0.92)],
            [cx * rRib, L.yWinBot - 0.006 * S, cz * rRib],
            [cx * rRib, L.yWinBot + L.winH * 0.5, cz * rRib],
            [cx * rRib, L.yWinTop + 0.006 * S, cz * rRib],
            [cx * (L.rBody * 0.92), L.yWinTop + 0.024 * S, cz * (L.rBody * 0.92)]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.010 * S, 10, 6, { profile: 'strap', capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`filter_frame_rib_${i + 1}`, ribGeo, matTrim)));
        ribGeo.dispose();

        for (const [tag, yBolt] of [['bot', L.yWinBot - 0.014 * S], ['top', L.yWinTop + 0.014 * S]]) {
            const bolt = makeMesh(`rib_bolt_${tag}_${i + 1}`, boltGeo, matMetal);
            bolt.position.set(cx * (L.rBody * 1.05), yBolt, cz * (L.rBody * 1.05));
            bolt.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.5);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 6. Threaded Neck Collar & Push-Pull Silicone Drinking Nozzle
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yShoulderTop - 0.008 * S],
        [L.rNeck * 1.12, L.yShoulderTop - 0.008 * S],
        [L.rNeck * 1.12, L.yShoulderTop + 0.024 * S],
        [L.rNeck * 0.92, L.yShoulderTop + 0.030 * S],
        [0, L.yShoulderTop + 0.030 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('filter_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, L.yShoulderTop + 0.022 * S],
        [L.rNozzle * 1.15, L.yShoulderTop + 0.022 * S],
        [L.rNozzle * 0.90, L.yShoulderTop + 0.044 * S],
        [L.rNozzle * 1.12, L.yShoulderTop + 0.068 * S],
        [L.rNozzle * 0.85, L.yShoulderTop + L.nozzleH],
        [0, L.yShoulderTop + L.nozzleH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('filter_drinking_nozzle', nozzleGeo, matSilicone)));
    nozzleGeo.dispose();

    // 7. Articulated Flip-Top Dust Cap (Zeroed Rest Pose + Offset Sink)
    const capPivot = mountPivotAtLocal('cap_pivot', animGroup, [0, L.hingeY, -L.rNeck * 1.12], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-125, 0] },
        defaultOpenRatio: capOpen
    });
    const capOffset = makeOffsetGroup(capPivot, 'cap_offset', { rot: [-capOpen * 1.95, 0, 0] });

    const hingePinGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.3);
    capOffset.add(makeMesh('cap_hinge_knuckle', hingePinGeo, matTrim));
    hingePinGeo.dispose();

    const capShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S],
        [L.rNeck * 1.18, 0.006 * S],
        [L.rNeck * 1.18, 0.056 * S],
        [L.rNeck * 0.96, 0.072 * S],
        [0, 0.074 * S]
    ], 18));
    const capShell = markNamedPart(makeMesh('filter_flip_cap', capShellGeo, matPrimary));
    capShell.position.set(0, 0.002 * S, L.rNeck * 1.12);
    capOffset.add(capShell);
    capShellGeo.dispose();

    const capTopRingGeo = makeLatheProfile([
        [L.rNeck * 0.56, 0.071 * S],
        [L.rNeck * 0.82, 0.071 * S],
        [L.rNeck * 0.82, 0.079 * S],
        [L.rNeck * 0.56, 0.079 * S]
    ], 16);
    const capTopRing = makeMesh('cap_top_medallion', capTopRingGeo, matTrim);
    capTopRing.position.set(0, 0.002 * S, L.rNeck * 1.12);
    capOffset.add(capTopRing);
    capTopRingGeo.dispose();

    const thumbTabGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const thumbTab = makeMesh('cap_thumb_tab', thumbTabGeo, matTrim);
    thumbTab.position.set(0, 0.014 * S, L.rNeck * 2.28);
    capOffset.add(thumbTab);
    thumbTabGeo.dispose();

    // 8. Optional Side Carabiner Clip, Paracord Lanyard & Hose-Barb Bypass Port
    if (hasCarabinerKit) {
        const bailLugGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.3);
        const bailLug = markNamedPart(makeMesh('filter_carabiner_lug', bailLugGeo, matTrim));
        bailLug.position.set(L.rBody * 0.96, L.yWinTop + 0.036 * S, 0);
        animGroup.add(bailLug);
        bailLugGeo.dispose();

        const caraPts = [
            [L.rBody * 1.08, L.yWinTop + 0.036 * S, 0],
            [L.rBody * 1.38, L.yWinTop + 0.044 * S, 0],
            [L.rBody * 1.50, L.yWinTop + 0.010 * S, 0],
            [L.rBody * 1.44, L.yWinTop - 0.056 * S, 0],
            [L.rBody * 1.18, L.yWinTop - 0.076 * S, 0],
            [L.rBody * 1.08, L.yWinTop - 0.040 * S, 0],
            [L.rBody * 1.08, L.yWinTop + 0.036 * S, 0]
        ];
        const caraGeo = makeTaperedTube(caraPts, L.rCaraWire, 14, 8, { profile: 'round', closed: true });
        animGroup.add(markNamedPart(makeMesh('filter_carabiner_clip', caraGeo, matMetal)));
        caraGeo.dispose();

        const gateLockGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rCaraWire * 1.55, -0.016 * S],
            [L.rCaraWire * 1.55, 0.016 * S], [0, 0.016 * S]
        ], 10);
        const gateLock = makeMesh('carabiner_gate_sleeve', gateLockGeo, matTrim);
        gateLock.position.set(L.rBody * 1.08, L.yWinTop - 0.008 * S, 0);
        animGroup.add(gateLock);
        gateLockGeo.dispose();

        const cordPts = [
            [L.rBody * 1.24, L.yWinTop - 0.072 * S, 0],
            [L.rBody * 1.36, L.yWinTop - 0.115 * S, 0.012 * S],
            [L.rBody * 1.28, L.yWinTop - 0.155 * S, 0],
            [L.rBody * 1.14, L.yWinTop - 0.120 * S, -0.012 * S],
            [L.rBody * 1.24, L.yWinTop - 0.072 * S, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 12, 6, { profile: 'round', closed: true });
        animGroup.add(markNamedPart(makeMesh('filter_paracord_loop', cordGeo, matCord)));
        cordGeo.dispose();

        const toggleGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
        const toggle = makeMesh('paracord_toggle_bead', toggleGeo, matTrim);
        toggle.position.set(L.rBody * 1.26, L.yWinTop - 0.105 * S, 0);
        animGroup.add(toggle);
        toggleGeo.dispose();

        // Lower-Left Quick-Connect Hose Barb Adapter
        const barbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S],
            [0.012 * S, 0.018 * S], [0.015 * S, 0.028 * S],
            [0.011 * S, 0.032 * S], [0.013 * S, 0.042 * S], [0, 0.044 * S]
        ], 12));
        const barb = markNamedPart(makeMesh('filter_hose_barb_port', barbGeo, matMetal));
        barb.position.set(-L.rBody * 0.94, L.baseH + 0.032 * S, 0);
        barb.rotation.z = Math.PI * 0.5;
        animGroup.add(barb);
        barbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_filter_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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