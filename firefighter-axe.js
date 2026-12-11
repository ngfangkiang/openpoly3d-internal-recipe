// Asset: firefighter_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Firefighter Rescue Axe with sculpted loft haft, faceted chopping edge, swappable rear head, and rescue strobe core.

export const meta = {
    id: 'firefighter_axe',
    name: 'Firefighter Rescue Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'rescue_breach_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'firefighter', 'rescue', 'tool', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'hazard_yellow', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'pickhead', options: ['pickhead', 'flathead', 'breacher'] },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Pickhead Axe', values: { finish: 'classic_red', accentColor: '', haftLength: 0.86, headStyle: 'pickhead', hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flathead', values: { finish: 'classic_red', accentColor: '', haftLength: 0.72, headStyle: 'flathead', hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rescue Longaxe', values: { finish: 'hazard_yellow', accentColor: '', haftLength: 1.04, headStyle: 'pickhead', hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Breacher', values: { finish: 'tactical_slate', accentColor: '#FF9E2C', haftLength: 0.90, headStyle: 'breacher', hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Claw Breacher', values: { finish: 'hazard_yellow', accentColor: '#00E5FF', haftLength: 0.82, headStyle: 'breacher', hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['firefighter_helmet', 'fire_extinguisher_prop', 'halligan_pry_bar', 'rescue_fire_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeLoftSurface, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_red', 'hazard_yellow', 'tactical_slate'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.72, 1.04, 0.86);
    const headStyle = pick(options.headStyle, ['pickhead', 'flathead', 'breacher'], 'pickhead');
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, haftLength, headStyle, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_red: { head: '#C93B4B', haft: '#B57B45', collar: '#3A414A', grip: '#2C3138', steel: '#D0DAE4', lanyard: '#D4A24C', glow: '#FF9E2C', stripe: '#F2C94C' },
        hazard_yellow: { head: '#E3A72F', haft: '#3A414A', collar: '#262B32', grip: '#1F2329', steel: '#DCE4EC', lanyard: '#C93B4B', glow: '#00E5FF', stripe: '#FF6B2B' },
        tactical_slate: { head: '#485260', haft: '#6E4726', collar: '#282D35', grip: '#23272E', steel: '#C2CEDB', lanyard: '#FF9E2C', glow: '#FF9E2C', stripe: '#E8F0F8' }
    };
    const pal = PALETTES[finish] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.028 * S,
        gripBotY: -0.155 * S,
        gripTopY: 0.145 * S,
        pommelY: -0.195 * S,
        haftLen: haftLength * S,
        headY: (haftLength - 0.06) * S,
        headThickX: 0.066 * S,
        edgeThickX: 0.036 * S,
        bladeReachZ: 0.235 * S,
        bladeHalfH: 0.128 * S,
        rMed: 0.036 * S
    });

    const matHead = makeMat('mat_axe_head', 'primary_surface', { color: pal.head, roughness: 0.36, metalness: 0.30, hdrMetalness: 0.52 });
    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCollar = makeMat('mat_axe_collar', 'metal_hardware', { color: pal.collar, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84 });
    const matHaft = makeMat('mat_axe_haft', 'wood_natural', { color: pal.haft, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matLanyard = makeMat('mat_axe_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matReflect = makeMat('mat_axe_reflect', 'emissive_core', {
        color: pal.stripe, roughness: 0.18, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_axe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_head) matByName.mat_axe_head.color.set(p.head);
        if (matByName.mat_axe_haft) matByName.mat_axe_haft.color.set(p.haft);
        if (matByName.mat_axe_collar) matByName.mat_axe_collar.color.set(p.collar);
        if (matByName.mat_axe_lanyard) matByName.mat_axe_lanyard.color.set(p.lanyard);
        if (matByName.mat_axe_reflect) {
            matByName.mat_axe_reflect.color.set(p.stripe);
            setDayEmissive(matByName.mat_axe_reflect, g, 0.12);
            setNightEmissive(matByName.mat_axe_reflect, g, 1.10);
        }
        if (matByName.mat_axe_beacon) {
            matByName.mat_axe_beacon.color.set(g);
            setDayEmissive(matByName.mat_axe_beacon, g, 0.32);
            setNightEmissive(matByName.mat_axe_beacon, g, 1.55);
        }
    });

    // Layer 1: Ergonomic Grip & Chunky Fawn's-Foot Pommel (grip center strictly at [0, 0, 0])
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY], [L.rGrip * 1.12, L.gripBotY], [L.rGrip * 1.06, -0.095 * S],
        [L.rGrip * 0.94, 0.0], [L.rGrip * 1.04, 0.095 * S], [L.rGrip * 1.10, L.gripTopY], [0, L.gripTopY]
    ], 16, [0.84, 1.0, 1.16]);
    const gripMesh = markNamedPart(makeMesh('axe_grip_core', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (0.98 + 0.08 * Math.abs(y / (0.14 * S))),
        L.gripBotY + 0.024 * S, L.gripTopY - 0.024 * S,
        { turns: 5.5, samples: 72, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const wrapMesh = makeMesh('axe_grip_wrap', wrapGeo, matCollar);
    wrapMesh.scale.set(0.86, 1.0, 1.16);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGrip * 1.24, -0.018 * S], [L.rGrip * 1.30, 0],
        [L.rGrip * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 16, [0.86, 1.0, 1.18]);
    const collarBot = makeMesh('axe_grip_collar_bot', collarRingGeo, matCollar);
    collarBot.position.set(0, L.gripBotY + 0.006 * S, 0);
    animGroup.add(collarBot);
    const collarTop = makeMesh('axe_grip_collar_top', collarRingGeo, matCollar);
    collarTop.position.set(0, L.gripTopY - 0.006 * S, 0);
    animGroup.add(collarTop);
    collarRingGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0.042 * S], [0.056 * S, 0.042 * S], [0.072 * S, -0.012 * S],
        [0.042 * S, -0.048 * S], [-0.048 * S, -0.044 * S], [-0.056 * S, 0.008 * S]
    ], 0.056 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const pommelMesh = markNamedPart(makeMesh('axe_pommel_knob', pommelGeo, matHead));
    pommelMesh.position.set(0, L.pommelY, 0.004 * S);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const bumperGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.094 * S, 0.009 * S, 2, 2.5);
    const bumperMesh = makeMesh('axe_pommel_bumper', bumperGeo, matGrip);
    bumperMesh.position.set(0, L.pommelY - 0.044 * S, 0.004 * S);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const rRivet = 0.010 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`axe_pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        pRiv.position.set(sx * 0.028 * S, L.pommelY - 0.004 * S, 0.006 * S);
        animGroup.add(pRiv);
    }

    // Layer 2: Sculpted Curved Haft, Safety Bands & Overstrike Guard
    const haftPath = [
        [0, L.gripTopY - 0.025 * S, 0],
        [0, L.haftLen * 0.36, -0.014 * S],
        [0, L.haftLen * 0.62, 0.004 * S],
        [0, L.haftLen * 0.84, 0.015 * S],
        [0, L.headY + 0.032 * S, 0.010 * S]
    ];
    const haftStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.033 * S },
        { t: 0.30, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.031 * S },
        { t: 0.60, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.034 * S },
        { t: 0.84, profile: 'circle', scaleX: 0.027 * S, scaleY: 0.040 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.044 * S }
    ];
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_haft_shaft', haftGeo, matHaft));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.016 * S], [0.030 * S, -0.016 * S], [0.032 * S, 0], [0.030 * S, 0.016 * S], [0, 0.016 * S]
    ], 14, [0.88, 1.0, 1.24]);
    const band1 = makeMesh('axe_haft_band_1', bandGeo, matReflect);
    band1.position.set(0, L.haftLen * 0.56, 0.001 * S);
    animGroup.add(band1);
    const band2 = makeMesh('axe_haft_band_2', bandGeo, matReflect);
    band2.position.set(0, L.haftLen * 0.64, 0.006 * S);
    animGroup.add(band2);
    bandGeo.dispose();

    const overstrikeY = L.headY - 0.115 * S;
    const overstrikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.098 * S, 0.013 * S, { segments: 2, smoothness: 2.45, taper: 1.12 }), 0.13);
    const overstrikeMesh = markNamedPart(makeMesh('axe_overstrike_collar', overstrikeGeo, matCollar));
    overstrikeMesh.position.set(0, overstrikeY, 0.013 * S);
    animGroup.add(overstrikeMesh);
    overstrikeGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const [idx, dy] of [-0.028 * S, 0.026 * S].entries()) {
            const bolt = makeMesh(`axe_collar_bolt_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matSteel);
            bolt.position.set(sx * 0.035 * S, overstrikeY + dy, 0.013 * S);
            animGroup.add(bolt);
        }
    }

    // Asymmetric side spanner lug / belt retention clip on +X flank
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.034 * S, 0.005 * S, 2, 2.4), 0.12);
    const clipMesh = makeMesh('axe_belt_clip', clipGeo, matSteel);
    clipMesh.position.set(0.041 * S, overstrikeY - 0.010 * S, 0.013 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Layer 3: Chunky Axe Head Cheek, Polished Faceted Cutting Edge & Top Eye Wedge
    const headBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.056 * S], [0.052 * S, -0.068 * S], [0.168 * S, -0.104 * S],
        [0.194 * S, -0.010 * S], [0.178 * S, 0.092 * S], [0.058 * S, 0.068 * S],
        [-0.088 * S, 0.056 * S]
    ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const headBodyMesh = markNamedPart(makeMesh('axe_head_body', headBodyGeo, matHead));
    headBodyMesh.position.set(0, L.headY, 0.010 * S);
    animGroup.add(headBodyMesh);
    headBodyGeo.dispose();

    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.132 * S, -0.096 * S], [0.214 * S, -L.bladeHalfH], [L.bladeReachZ, -0.044 * S],
        [L.bladeReachZ + 0.008 * S, 0.022 * S], [0.218 * S, L.bladeHalfH * 0.92], [0.140 * S, 0.084 * S]
    ], L.edgeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.18);
    const bladeEdgeMesh = markNamedPart(makeMesh('axe_blade_edge', bladeEdgeGeo, matSteel));
    bladeEdgeMesh.position.set(0, L.headY, 0.010 * S);
    animGroup.add(bladeEdgeMesh);
    bladeEdgeGeo.dispose();

    const wedgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.108 * S, 0.008 * S, 2, 2.4), 0.14);
    const wedgeCapMesh = makeMesh('axe_eye_wedge_cap', wedgeCapGeo, matCollar);
    wedgeCapMesh.position.set(0, L.headY + 0.068 * S, 0.010 * S);
    animGroup.add(wedgeCapMesh);
    wedgeCapGeo.dispose();

    const pinGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    for (const [idx, dz] of [-0.024 * S, 0.024 * S].entries()) {
        const pin = makeMesh(`axe_eye_wedge_pin_${idx + 1}`, pinGeo, matSteel);
        pin.position.set(0, L.headY + 0.080 * S, 0.010 * S + dz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Cheek Medallions + 512px Circular Rescue Emblem Decals (zero occlusion)
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMed, 0], [L.rMed, 0.008 * S], [L.rMed * 0.88, 0.012 * S], [0, 0.012 * S]
    ], 20);
    const medL = makeMesh('axe_cheek_medallion_l', medGeo, matCollar);
    medL.rotation.z = -Math.PI * 0.5;
    medL.position.set(L.headThickX * 0.5 - 0.002 * S, L.headY, 0.022 * S);
    animGroup.add(medL);
    const medR = makeMesh('axe_cheek_medallion_r', medGeo, matCollar);
    medR.rotation.z = Math.PI * 0.5;
    medR.position.set(-L.headThickX * 0.5 + 0.002 * S, L.headY, 0.022 * S);
    animGroup.add(medR);
    medGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_axe_badge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#23272E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.head;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.30);
        ctx2d.lineTo(cx + w * 0.24, cy);
        ctx2d.lineTo(cx, cy + h * 0.30);
        ctx2d.lineTo(cx - w * 0.24, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FD-01', cx, cy, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.18, clipCircle: true });
    const decalDiam = L.rMed * 1.56;
    mountSurfaceDecal('axe_badge_decal_l', medL, badgeMat, [decalDiam, decalDiam], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_badge_decal_r', medR, badgeMat, [decalDiam, decalDiam], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    for (const sx of [-1, 1]) {
        for (const [idx, dz] of [-0.048 * S, 0.118 * S].entries()) {
            const hRiv = makeMesh(`axe_head_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matSteel);
            hRiv.position.set(sx * (L.headThickX * 0.50 + 0.002 * S), L.headY + (idx === 0 ? 0.018 * S : -0.022 * S), 0.010 * S + dz);
            animGroup.add(hRiv);
        }
    }

    // Swappable Rear Head Structure (pickhead | flathead | breacher)
    if (headStyle === 'pickhead') {
        const pickCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.88, 0.092 * S, 0.042 * S, 0.010 * S, 2, 2.4), 0.14);
        const pickCollar = makeMesh('axe_pick_collar', pickCollarGeo, matCollar);
        pickCollar.position.set(0, L.headY, -0.082 * S);
        animGroup.add(pickCollar);
        pickCollarGeo.dispose();

        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.225 * S, -0.064 * S], [-0.155 * S, -0.050 * S], [-0.072 * S, -0.036 * S],
            [-0.072 * S, 0.038 * S], [-0.148 * S, 0.026 * S], [-0.232 * S, -0.036 * S]
        ], L.edgeThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
        const pickMesh = markNamedPart(makeMesh('axe_pick_spike', pickGeo, matSteel));
        pickMesh.position.set(0, L.headY, 0.010 * S);
        animGroup.add(pickMesh);
        pickGeo.dispose();
    } else if (headStyle === 'flathead') {
        const pollNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.96, 0.104 * S, 0.056 * S, 0.011 * S, 2, 2.4), 0.13);
        const pollNeck = makeMesh('axe_poll_neck', pollNeckGeo, matCollar);
        pollNeck.position.set(0, L.headY, -0.092 * S);
        animGroup.add(pollNeck);
        pollNeckGeo.dispose();

        const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.12, 0.118 * S, 0.036 * S, 0.010 * S, 2, 2.4), 0.16);
        const pollFace = markNamedPart(makeMesh('axe_poll_face', pollFaceGeo, matSteel));
        pollFace.position.set(0, L.headY, -0.128 * S);
        animGroup.add(pollFace);
        pollFaceGeo.dispose();
    } else {
        const breachCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.98, 0.102 * S, 0.048 * S, 0.010 * S, 2, 2.4), 0.14);
        const breachCollar = makeMesh('axe_breacher_collar', breachCollarGeo, matCollar);
        breachCollar.position.set(0, L.headY, -0.088 * S);
        animGroup.add(breachCollar);
        breachCollarGeo.dispose();

        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.210 * S, -0.056 * S], [-0.148 * S, -0.046 * S], [-0.078 * S, -0.032 * S],
            [-0.078 * S, 0.038 * S], [-0.156 * S, 0.030 * S], [-0.214 * S, -0.022 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
        for (const sx of [-1, 1]) {
            const claw = markNamedPart(makeMesh(`axe_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel));
            claw.position.set(sx * 0.020 * S, L.headY, 0.010 * S);
            animGroup.add(claw);
        }
        clawGeo.dispose();
    }

    // Layer 4: Rescue Strobe Core Pivot (role: energy_core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.088 * S, 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = makeLatheProfile([
        [0, -0.010 * S], [0.022 * S, -0.010 * S], [0.024 * S, 0.004 * S], [0.018 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    corePivot.add(makeMesh('axe_beacon_bezel', bezelGeo, matCollar));
    bezelGeo.dispose();

    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const lensMesh = makeMesh('axe_beacon_lens', lensGeo, matBeacon, false);
    lensMesh.position.set(0, 0.016 * S, 0);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    // Optional Skinned Rescue Wrist Lanyard
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_lanyard_ring', ringGeo, matSteel);
        pommelRing.position.set(0, L.pommelY - 0.052 * S, -0.022 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.058 * S, -0.022 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('axe_wrist_lanyard', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.014 * S], [0.012 * S, -0.128 * S, -0.022 * S]
        ], [0.013 * S, 0.016 * S, 0.009 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const toggleGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const toggleMesh = makeMesh('axe_lanyard_toggle', toggleGeo, matCollar);
        toggleMesh.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(toggleMesh);
        toggleGeo.dispose();
    }

    rivetGeo.dispose();

    // Sockets & Analytical Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.haftLen * 0.44, -0.008 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + 0.020 * S, 0.010 * S + L.bladeReachZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}