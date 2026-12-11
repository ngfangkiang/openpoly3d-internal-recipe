// Asset: spyglass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Telescoping Nautical Brass Spyglass with leather-wrapped main barrel,
// 2 prismatic draw tubes, hinged objective lens cap, optical star-reticle, and display cradle.

export const meta = {
    id: 'spyglass',
    name: 'Nautical Brass Spyglass',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inspectable_tool'],
    sceneTags: ['spyglass', 'telescope', 'pirate', 'nautical', 'brass', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendAmount: { type: 'number', group: 'proportion', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasLensCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Brass Spyglass',
            values: { rarity: 'epic', accentColor: '', extendAmount: 0.75, hasDisplayStand: true, hasLensCap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Collapsed Pocket Glass',
            values: { rarity: 'rare', accentColor: '', extendAmount: 0.0, hasDisplayStand: false, hasLensCap: true, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Admiral Grand Spyglass',
            values: { rarity: 'legendary', accentColor: '', extendAmount: 1.0, hasDisplayStand: true, hasLensCap: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlight Navigator',
            values: { rarity: 'epic', accentColor: '#00E5FF', extendAmount: 0.50, hasDisplayStand: true, hasLensCap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Scout Glass',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', extendAmount: 1.0, hasDisplayStand: false, hasLensCap: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['compass_pocket_watch', 'pirate_treasure_map_scroll', 'nautical_brass_sextant', 'ship_captain_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.75);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasLensCap = options.hasLensCap !== undefined ? Boolean(options.hasLensCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, extendAmount, hasDisplayStand, hasLensCap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { brass: '#A9B6C4', trimDark: '#3A434E', leather: '#384C63', wood: '#6E4B32', glow: '#38BDF8' },
        epic: { brass: '#D4A24C', trimDark: '#4D3824', leather: '#6E3B23', wood: '#8B5530', glow: '#00E5FF' },
        legendary: { brass: '#E8BC52', trimDark: '#593420', leather: '#7C2630', wood: '#6E3D22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        centerY: (hasDisplayStand ? 0.145 : 0.068) * S,
        barrelLen: 0.210 * S,
        barrelZ0: -0.145 * S,
        barrelZ1: 0.065 * S,
        rBarrel: 0.044 * S,
        rCollar: 0.050 * S,
        rEyepiece: 0.032 * S,
        eyepieceLen: 0.042 * S,
        tube1Len: 0.135 * S,
        rTube1: 0.038 * S,
        slide1Max: 0.095 * S,
        slide1Offset: 0.095 * S * extendAmount,
        tube2Len: 0.130 * S,
        rTube2: 0.033 * S,
        rObjBell: 0.052 * S,
        slide2Max: 0.092 * S,
        slide2Offset: 0.092 * S * extendAmount,
        capOpenRad: extendAmount > 0.15 ? 1.96 : 0.0,
        standW: 0.140 * S,
        standD: 0.250 * S,
        standBaseH: 0.028 * S,
        cradleFrontZ: 0.042 * S,
        cradleRearZ: -0.118 * S
    });

    const matBrass = makeMat('mat_spyglass_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrimDark = makeMat('mat_spyglass_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_spyglass_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matWood = makeMat('mat_spyglass_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.02
    });
    const matGlass = makeMat('mat_spyglass_glass', 'glass_clear', {
        color: '#9BE0FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_spyglass_reticle', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_spyglass_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#3B2B1C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? rad * 0.78 : rad * 0.46;
            ctx.fillStyle = i % 2 === 0 ? '#F2CE6E' : '#B88934';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang - 0.18) * rad * 0.16, cy + Math.sin(ang - 0.18) * rad * 0.16);
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.lineTo(cx + Math.cos(ang + 0.18) * rad * 0.16, cy + Math.sin(ang + 0.18) * rad * 0.16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    const matPlaqueDecal = makeCanvasDecal('mat_spyglass_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#523B1F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#FFF2C6';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NAVIGATOR', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spyglass_brass) matByName.mat_spyglass_brass.color.set(p.brass);
        if (matByName.mat_spyglass_trim_dark) matByName.mat_spyglass_trim_dark.color.set(p.trimDark);
        if (matByName.mat_spyglass_leather) matByName.mat_spyglass_leather.color.set(p.leather);
        if (matByName.mat_spyglass_wood) matByName.mat_spyglass_wood.color.set(p.wood);
        if (matByName.mat_spyglass_reticle) {
            matByName.mat_spyglass_reticle.color.set(g);
            setDayEmissive(matByName.mat_spyglass_reticle, g, 0.30);
            setNightEmissive(matByName.mat_spyglass_reticle, g, 1.45);
        }
    });

    // ---- 1. Main Leather-Wrapped Barrel & Brass Collars ----
    const barrelGeo = makeLatheProfile([
        [0, L.barrelZ0],
        [L.rBarrel * 0.92, L.barrelZ0],
        [L.rBarrel, L.barrelZ0 + 0.014 * S],
        [L.rBarrel * 1.03, (L.barrelZ0 + L.barrelZ1) * 0.5],
        [L.rBarrel, L.barrelZ1 - 0.014 * S],
        [L.rBarrel * 0.92, L.barrelZ1],
        [0, L.barrelZ1]
    ], 20);
    const barrelMesh = makeMesh('spyglass_main_barrel', barrelGeo, matLeather);
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.centerY, 0);
    animGroup.add(markNamedPart(barrelMesh));
    barrelGeo.dispose();

    const makeCollarMesh = (name, zStart, zEnd, rIn, rOut, mat) => {
        const geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rIn, zStart],
            [rOut, zStart + 0.004 * S],
            [rOut, zEnd - 0.004 * S],
            [rIn, zEnd]
        ], 20));
        const m = makeMesh(name, geo, mat);
        m.rotation.x = Math.PI * 0.5;
        m.position.set(0, L.centerY, 0);
        geo.dispose();
        return m;
    };

    animGroup.add(markNamedPart(makeCollarMesh('barrel_rear_collar', L.barrelZ0 - 0.004 * S, L.barrelZ0 + 0.026 * S, L.rBarrel * 0.86, L.rCollar, matBrass)));
    animGroup.add(markNamedPart(makeCollarMesh('barrel_front_collar', L.barrelZ1 - 0.028 * S, L.barrelZ1 + 0.006 * S, L.rTube1 * 0.92, L.rCollar * 1.03, matBrass)));
    animGroup.add(makeCollarMesh('barrel_mid_band', -0.052 * S, -0.028 * S, L.rBarrel * 0.96, L.rBarrel * 1.09, matBrass));

    // Leather stitching ridge along top seam
    const stitchGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.barrelLen * 0.72, 0.003 * S, 1, 2.2);
    const stitchMesh = makeMesh('barrel_stitch_seam', stitchGeo, matTrimDark);
    stitchMesh.position.set(0, L.centerY + L.rBarrel * 1.01, (L.barrelZ0 + L.barrelZ1) * 0.5);
    animGroup.add(stitchMesh);
    stitchGeo.dispose();

    // Chunky brass rivets around front & rear collars
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const rx = Math.cos(ang) * L.rCollar * 0.98;
        const ry = Math.sin(ang) * L.rCollar * 0.98;
        const rFront = makeMesh(`barrel_front_rivet_${i + 1}`, rivetGeo, matTrimDark);
        rFront.position.set(rx, L.centerY + ry, L.barrelZ1 - 0.011 * S);
        animGroup.add(rFront);
        const rRear = makeMesh(`barrel_rear_rivet_${i + 1}`, rivetGeo, matTrimDark);
        rRear.position.set(rx, L.centerY + ry, L.barrelZ0 + 0.011 * S);
        animGroup.add(rRear);
    }
    rivetGeo.dispose();

    // Illuminated starlight calibration pips on mid brass band
    const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const pip = makeMesh(`barrel_calibration_pip_${i + 1}`, pipGeo, matReticle, false);
        pip.position.set(Math.cos(ang) * L.rBarrel * 1.09, L.centerY + Math.sin(ang) * L.rBarrel * 1.09, -0.040 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // Rear sighting vane on top of rear collar
    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.007 * S, 0], [0.007 * S, 0], [0.005 * S, 0.018 * S],
        [0.002 * S, 0.018 * S], [0, 0.012 * S], [-0.002 * S, 0.018 * S], [-0.005 * S, 0.018 * S]
    ], 0.007 * S, 0.0015 * S));
    const rearSight = makeMesh('barrel_rear_sight_vane', rearSightGeo, matBrass);
    rearSight.position.set(0, L.centerY + L.rCollar * 0.92, L.barrelZ0 + 0.012 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    // Asymmetric side lanyard D-ring & braided leather wrist loop on +X side
    const lugGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.3);
    const lugMesh = makeMesh('barrel_lanyard_lug', lugGeo, matBrass);
    lugMesh.position.set(L.rCollar * 0.98, L.centerY, L.barrelZ0 + 0.012 * S);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const loopPts = [
        [L.rCollar * 1.04, L.centerY + 0.004 * S, L.barrelZ0 + 0.012 * S],
        [L.rCollar * 1.48, L.centerY - 0.014 * S, L.barrelZ0 - 0.004 * S],
        [L.rCollar * 1.42, L.centerY - 0.036 * S, L.barrelZ0 - 0.022 * S],
        [L.rCollar * 1.12, L.centerY - 0.024 * S, L.barrelZ0 - 0.002 * S],
        [L.rCollar * 1.04, L.centerY - 0.004 * S, L.barrelZ0 + 0.012 * S]
    ];
    const lanyardGeo = makeTaperedTube(loopPts, 0.0055 * S, 14, 8, { profile: 'strap', aspect: 1.35 });
    animGroup.add(markNamedPart(makeMesh('barrel_leather_lanyard', lanyardGeo, matLeather)));
    lanyardGeo.dispose();

    // ---- 2. Rear Eyepiece Assembly (-Z) ----
    const eyeZ0 = L.barrelZ0 - L.eyepieceLen;
    const eyepieceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, eyeZ0],
        [L.rEyepiece * 1.05, eyeZ0],
        [L.rEyepiece * 1.14, eyeZ0 + 0.010 * S],
        [L.rEyepiece * 0.88, eyeZ0 + 0.018 * S],
        [L.rEyepiece * 0.96, L.barrelZ0 + 0.004 * S],
        [0, L.barrelZ0 + 0.004 * S]
    ], 18));
    const eyepieceMesh = makeMesh('spyglass_eyepiece_cup', eyepieceGeo, matBrass);
    eyepieceMesh.rotation.x = Math.PI * 0.5;
    eyepieceMesh.position.set(0, L.centerY, 0);
    animGroup.add(markNamedPart(eyepieceMesh));
    eyepieceGeo.dispose();

    const eyeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEyepiece * 0.62, eyeZ0 - 0.004 * S],
        [L.rEyepiece * 1.06, eyeZ0 - 0.004 * S],
        [L.rEyepiece * 1.12, eyeZ0 + 0.006 * S],
        [L.rEyepiece * 0.62, eyeZ0 + 0.006 * S]
    ], 18));
    const eyeRim = makeMesh('eyepiece_rubber_cup', eyeRimGeo, matTrimDark);
    eyeRim.rotation.x = Math.PI * 0.5;
    eyeRim.position.set(0, L.centerY, 0);
    animGroup.add(eyeRim);
    eyeRimGeo.dispose();

    const eyeGlassGeo = makeLatheProfile([
        [0, eyeZ0 - 0.001 * S],
        [L.rEyepiece * 0.60, eyeZ0 - 0.001 * S],
        [L.rEyepiece * 0.60, eyeZ0 + 0.004 * S],
        [0, eyeZ0 + 0.006 * S]
    ], 16);
    const eyeGlass = makeMesh('eyepiece_lens_glass', eyeGlassGeo, matGlass, false);
    eyeGlass.rotation.x = Math.PI * 0.5;
    eyeGlass.position.set(0, L.centerY, 0);
    animGroup.add(eyeGlass);
    eyeGlassGeo.dispose();

    // Dust-shutter slider tab on eyepiece
    const shutterTabGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const shutterTab = makeMesh('eyepiece_shutter_tab', shutterTabGeo, matBrass);
    shutterTab.position.set(-L.rEyepiece * 0.96, L.centerY + L.rEyepiece * 0.42, eyeZ0 + 0.006 * S);
    animGroup.add(shutterTab);
    shutterTabGeo.dispose();

    // ---- 3. Telescoping Draw Tube 1 (Prismatic Slide Pivot) ----
    const tube1Pivot = mountPivotAtLocal('draw_tube_1_pivot', animGroup, [0, L.centerY, L.barrelZ1 - 0.036 * S], {
        role: 'telescope_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.slide1Max] },
        defaultOpenRatio: extendAmount
    });
    const tube1Offset = makeOffsetGroup(tube1Pivot, 'draw_tube_1_offset', [0, 0, 0], [0, 0, L.slide1Offset]);

    const tube1Geo = makeLatheProfile([
        [0, -0.070 * S],
        [L.rTube1, -0.070 * S],
        [L.rTube1, L.tube1Len - 0.014 * S],
        [L.rTube1 * 1.12, L.tube1Len - 0.010 * S],
        [L.rTube1 * 1.12, L.tube1Len],
        [0, L.tube1Len]
    ], 18);
    const tube1Mesh = makeMesh('draw_tube_1_body', tube1Geo, matBrass);
    tube1Mesh.rotation.x = Math.PI * 0.5;
    tube1Offset.add(markNamedPart(tube1Mesh));
    tube1Geo.dispose();

    const tube1BandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube1 * 0.96, L.tube1Len - 0.024 * S],
        [L.rTube1 * 1.16, L.tube1Len - 0.020 * S],
        [L.rTube1 * 1.16, L.tube1Len - 0.004 * S],
        [L.rTube1 * 0.96, L.tube1Len]
    ], 18));
    const tube1Band = makeMesh('draw_tube_1_collar', tube1BandGeo, matTrimDark);
    tube1Band.rotation.x = Math.PI * 0.5;
    tube1Offset.add(tube1Band);
    tube1BandGeo.dispose();

    // Engraved calibration ring on middle draw tube
    const scaleRingGeo = makeLatheProfile([
        [L.rTube1 * 0.98, L.tube1Len * 0.44],
        [L.rTube1 * 1.07, L.tube1Len * 0.46],
        [L.rTube1 * 1.07, L.tube1Len * 0.58],
        [L.rTube1 * 0.98, L.tube1Len * 0.60]
    ], 18);
    const scaleRing = makeMesh('draw_tube_1_scale_ring', scaleRingGeo, matTrimDark);
    scaleRing.rotation.x = Math.PI * 0.5;
    tube1Offset.add(scaleRing);
    scaleRingGeo.dispose();

    // ---- 4. Telescoping Draw Tube 2 & Flared Objective Bell (Nested Prismatic Slide) ----
    const tube2Pivot = mountPivotAtLocal('draw_tube_2_pivot', tube1Offset, [0, 0, L.tube1Len - 0.028 * S], {
        role: 'telescope_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.slide2Max] },
        defaultOpenRatio: extendAmount
    });
    const tube2Offset = makeOffsetGroup(tube2Pivot, 'draw_tube_2_offset', [0, 0, 0], [0, 0, L.slide2Offset]);

    const tube2Geo = makeLatheProfile([
        [0, -0.068 * S],
        [L.rTube2, -0.068 * S],
        [L.rTube2, L.tube2Len * 0.58],
        [L.rObjBell * 0.94, L.tube2Len * 0.78],
        [L.rObjBell, L.tube2Len * 0.94],
        [L.rObjBell * 0.90, L.tube2Len],
        [0, L.tube2Len]
    ], 20);
    const tube2Mesh = makeMesh('draw_tube_2_objective_bell', tube2Geo, matBrass);
    tube2Mesh.rotation.x = Math.PI * 0.5;
    tube2Offset.add(markNamedPart(tube2Mesh));
    tube2Geo.dispose();

    // Front dark sunshade rim
    const sunshadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObjBell * 0.80, L.tube2Len - 0.012 * S],
        [L.rObjBell * 1.05, L.tube2Len - 0.010 * S],
        [L.rObjBell * 1.05, L.tube2Len + 0.008 * S],
        [L.rObjBell * 0.82, L.tube2Len + 0.008 * S],
        [L.rObjBell * 0.80, L.tube2Len - 0.004 * S]
    ], 20));
    const sunshade = makeMesh('objective_sunshade_rim', sunshadeGeo, matTrimDark);
    sunshade.rotation.x = Math.PI * 0.5;
    tube2Offset.add(markNamedPart(sunshade));
    sunshadeGeo.dispose();

    // Opaque dark optical baffle recessed behind objective lens
    const baffleGeo = makeLatheProfile([
        [0, L.tube2Len - 0.014 * S],
        [L.rObjBell * 0.78, L.tube2Len - 0.014 * S],
        [L.rObjBell * 0.78, L.tube2Len - 0.008 * S],
        [0, L.tube2Len - 0.008 * S]
    ], 18);
    const baffleMesh = makeMesh('objective_optical_baffle', baffleGeo, matTrimDark);
    baffleMesh.rotation.x = Math.PI * 0.5;
    tube2Offset.add(baffleMesh);
    baffleGeo.dispose();

    // Opaque glowing etched star-reticle ring behind curved glass (zero Z-sort flicker)
    const reticleGeo = makeLatheProfile([
        [L.rObjBell * 0.42, L.tube2Len - 0.007 * S],
        [L.rObjBell * 0.60, L.tube2Len - 0.007 * S],
        [L.rObjBell * 0.60, L.tube2Len - 0.003 * S],
        [L.rObjBell * 0.42, L.tube2Len - 0.003 * S]
    ], 20);
    const reticleMesh = makeMesh('objective_reticle_ring', reticleGeo, matReticle, false);
    reticleMesh.rotation.x = Math.PI * 0.5;
    tube2Offset.add(markNamedPart(reticleMesh));
    reticleGeo.dispose();

    const reticleCoreGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const reticleCore = makeMesh('objective_reticle_core', reticleCoreGeo, matReticle, false);
    reticleCore.position.set(0, 0, L.tube2Len - 0.005 * S);
    tube2Offset.add(reticleCore);
    reticleCoreGeo.dispose();

    // Convex front crystal objective lens
    const objGlassGeo = makeLatheProfile([
        [0, L.tube2Len - 0.001 * S],
        [L.rObjBell * 0.78, L.tube2Len - 0.001 * S],
        [L.rObjBell * 0.76, L.tube2Len + 0.004 * S],
        [L.rObjBell * 0.42, L.tube2Len + 0.009 * S],
        [0, L.tube2Len + 0.011 * S]
    ], 20);
    const objGlass = makeMesh('objective_convex_lens', objGlassGeo, matGlass, false);
    objGlass.rotation.x = Math.PI * 0.5;
    tube2Offset.add(markNamedPart(objGlass));
    objGlassGeo.dispose();

    // Objective bell bezel studs & front sighting bead
    const studGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const stud = makeMesh(`objective_bezel_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rObjBell * 1.03, Math.sin(ang) * L.rObjBell * 1.03, L.tube2Len - 0.001 * S);
        tube2Offset.add(stud);
    }
    studGeo.dispose();

    const frontBeadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const frontBead = makeMesh('objective_front_sight_bead', frontBeadGeo, matBrass);
    frontBead.position.set(0, L.rObjBell * 1.08, L.tube2Len * 0.84);
    tube2Offset.add(frontBead);
    frontBeadGeo.dispose();

    // ---- 5. Hinged Objective Lens Cap (Structure Toggle) ----
    if (hasLensCap) {
        const hingeKnuckleGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.3);
        const hingeKnuckle = makeMesh('lens_cap_hinge_knuckle', hingeKnuckleGeo, matBrass);
        hingeKnuckle.position.set(0, L.rObjBell * 1.02, L.tube2Len + 0.002 * S);
        tube2Offset.add(hingeKnuckle);
        hingeKnuckleGeo.dispose();

        const capPivot = mountPivotAtLocal('lens_cap_pivot', tube2Offset, [0, L.rObjBell * 1.05, L.tube2Len + 0.006 * S], {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 125] },
            defaultOpenRatio: extendAmount > 0.15 ? 0.90 : 0.0
        });
        const capOffset = makeOffsetGroup(capPivot, 'lens_cap_offset', [L.capOpenRad, 0, 0], [0, 0, 0]);

        const capArmGeo = makeRoundedBox(0.014 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const capArm = makeMesh('lens_cap_hinge_arm', capArmGeo, matBrass);
        capArm.position.set(0, -0.010 * S, 0.004 * S);
        capOffset.add(capArm);
        capArmGeo.dispose();

        const capDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rObjBell * 1.02, 0],
            [L.rObjBell * 1.06, 0.004 * S],
            [L.rObjBell * 1.06, 0.012 * S],
            [L.rObjBell * 0.88, 0.015 * S],
            [0, 0.015 * S]
        ], 20));
        const capDisc = makeMesh('objective_lens_cap', capDiscGeo, matBrass);
        capDisc.rotation.x = Math.PI * 0.5;
        capDisc.position.set(0, -L.rObjBell * 1.05, 0.002 * S);
        capOffset.add(markNamedPart(capDisc));
        capDiscGeo.dispose();

        // Circular compass-rose medallion decal on outer flat face of lens cap
        mountSurfaceDecal('lens_cap_compass_emblem', capDisc, matCompassDecal, [L.rObjBell * 1.56, L.rObjBell * 1.56], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: capOffset
        });

        const latchGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const latchMesh = makeMesh('lens_cap_thumb_latch', latchGeo, matTrimDark);
        latchMesh.position.set(0, -L.rObjBell * 2.10, 0.008 * S);
        capOffset.add(latchMesh);
        latchGeo.dispose();
    }

    // ---- 6. Carved Mahogany & Brass Display Cradle (Structure Toggle) ----
    if (hasDisplayStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.008 * S, 2, 2.35));
        const plinthMesh = makeMesh('stand_mahogany_plinth', plinthGeo, matWood);
        plinthMesh.position.set(0, L.standBaseH * 0.5 + 0.008 * S, (L.cradleFrontZ + L.cradleRearZ) * 0.5);
        animGroup.add(markNamedPart(plinthMesh));
        plinthGeo.dispose();

        const rimGeo = makeRoundedBox(L.standW * 0.94, 0.008 * S, L.standD * 0.94, 0.003 * S, 1, 2.2);
        const rimMesh = makeMesh('stand_brass_step_rim', rimGeo, matBrass);
        rimMesh.position.set(0, L.standBaseH + 0.010 * S, (L.cradleFrontZ + L.cradleRearZ) * 0.5);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        // 4 chunky brass corner feet
        const footGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, 0.006 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const plinthCenterZ = (L.cradleFrontZ + L.cradleRearZ) * 0.5;
        for (const [fi, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
            const foot = makeMesh(`stand_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(sx * (L.standW * 0.38), 0, plinthCenterZ + sz * (L.standD * 0.40));
            animGroup.add(foot);
        }
        footGeo.dispose();

        // Sculpted U-cradle stanchions cradling the main barrel
        const cradleTopY = L.centerY + 0.004 * S;
        const cradleBaseY = L.standBaseH + 0.006 * S;
        const cradleH = cradleTopY - cradleBaseY;
        const rNotch = L.rBarrel * 0.96;
        const notchCy = cradleH - 0.004 * S;
        const cradlePts = [
            [-0.044 * S, 0],
            [0.044 * S, 0],
            [0.052 * S, cradleH * 0.65],
            [0.052 * S, cradleH]
        ];
        for (let k = 0; k <= 8; k++) {
            const ang = (k / 8) * Math.PI;
            cradlePts.push([Math.cos(ang) * rNotch, notchCy - Math.sin(ang) * rNotch]);
        }
        cradlePts.push([-0.052 * S, cradleH], [-0.052 * S, cradleH * 0.65]);

        const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.022 * S, 0.003 * S));
        for (const [tag, zPos] of [['front', L.cradleFrontZ], ['rear', L.cradleRearZ]]) {
            const cradle = makeMesh(`stand_cradle_${tag}`, cradleGeo, matWood);
            cradle.position.set(0, cradleBaseY, zPos - 0.011 * S);
            animGroup.add(markNamedPart(cradle));

            const footTrimGeo = makeRoundedBox(0.096 * S, 0.012 * S, 0.030 * S, 0.003 * S, 1, 2.2);
            const footTrim = makeMesh(`stand_cradle_collar_${tag}`, footTrimGeo, matBrass);
            footTrim.position.set(0, cradleBaseY + 0.006 * S, zPos);
            animGroup.add(footTrim);
            footTrimGeo.dispose();
        }
        cradleGeo.dispose();

        // Front brass nameplate plaque + engraved decal
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.2));
        const plaqueMesh = makeMesh('stand_brass_nameplate', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, L.standBaseH * 0.5 + 0.008 * S, plinthCenterZ + L.standD * 0.5 + 0.001 * S);
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.074 * S, 0.016 * S], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // ---- 7. Standard Hardware Socket & Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_spyglass_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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