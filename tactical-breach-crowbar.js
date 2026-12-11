// Asset: tactical_breach_crowbar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'tactical_breach_crowbar',
    name: 'Tactical Breach Crowbar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'breach_tool', 'energy_core'],
    sceneTags: ['weapon', 'crowbar', 'breach', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'hazard_red', options: ['hazard_red', 'stealth_ops', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.70, step: 0.06 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSerratedGuard: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Breacher Red-Bar', values: { finish: 'hazard_red', accentColor: '', shaftLength: 0.54, scale: 1.0, hasSerratedGuard: true, hasLanyard: true, nightMode: false } },
        compact_min: { label: 'Compact Entry Pry', values: { finish: 'stealth_ops', accentColor: '', shaftLength: 0.40, scale: 0.88, hasSerratedGuard: false, hasLanyard: false, nightMode: false } },
        grand_max: { label: 'Heavy Halligan Bar', values: { finish: 'rescue_amber', accentColor: '', shaftLength: 0.70, scale: 1.15, hasSerratedGuard: true, hasLanyard: true, nightMode: false } },
        night_or_state: { label: 'Night-Ops Strobe Bar', values: { finish: 'stealth_ops', accentColor: '#00E5FF', shaftLength: 0.58, scale: 1.0, hasSerratedGuard: true, hasLanyard: false, nightMode: true } },
        alt_silhouette: { label: 'Rescue Claw Bar', values: { finish: 'rescue_amber', accentColor: '#FF9E2C', shaftLength: 0.48, scale: 1.05, hasSerratedGuard: false, hasLanyard: true, nightMode: false } }
    },
    relatedAssets: ['tactical_riot_shield', 'breach_charge_satchel', 'hydraulic_bolt_cutter', 'urban_swat_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['hazard_red', 'stealth_ops', 'rescue_amber'], 'hazard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.40, 0.70, 0.54);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);
    const hasSerratedGuard = options.hasSerratedGuard !== undefined ? Boolean(options.hasSerratedGuard) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ finish, accentColor, shaftLength, scale: S, hasSerratedGuard, hasLanyard, nightMode });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        hazard_red: { coat: '#C93B4B', steel: '#B8C4D0', darkIron: '#3A414A', rubber: '#262B33', cord: '#D4A24C', glow: '#FF9E2C', stripe: '#FFF6E5' },
        stealth_ops: { coat: '#46505E', steel: '#9AA8B8', darkIron: '#2A3038', rubber: '#1F232A', cord: '#3B8C5A', glow: '#00E5FF', stripe: '#B8C4D0' },
        rescue_amber: { coat: '#D98A2B', steel: '#C8D3DF', darkIron: '#343B44', rubber: '#252A32', cord: '#C93B4B', glow: '#00E5FF', stripe: '#252A32' }
    };
    const pal = PALETTES[finish] || PALETTES.hazard_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.027 * S,
        shaftLen: shaftLength * S,
        shaftThickX: 0.052 * S,
        shaftDepthZ: 0.064 * S,
        collarThickX: 0.074 * S,
        collarH: 0.115 * S,
        collarDepthZ: 0.094 * S,
        headThickX: 0.058 * S,
        rBolt: 0.011 * S,
        rRivet: 0.010 * S
    });

    const matCoat = makeMat('mat_bar_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_bar_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_bar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_bar_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_bar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.hazard_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_coat) matByName.mat_bar_coat.color.set(p.coat);
        if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
        if (matByName.mat_bar_dark_iron) matByName.mat_bar_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bar_cord) matByName.mat_bar_cord.color.set(p.cord);
        if (matByName.mat_bar_beacon) {
            matByName.mat_bar_beacon.color.set(g);
            setDayEmissive(matByName.mat_bar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_bar_beacon, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matDarkIron, gem: matBeacon }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'crowbar_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerBolsterY = gripRes.pommelBottomY + 0.024 * S;
    const lowerBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.082 * S, 0.012 * S, 2, 2.45));
    const lowerBolster = markNamedPart(makeMesh('grip_lower_bolster', lowerBolsterGeo, matDarkIron));
    lowerBolster.position.set(0, lowerBolsterY, 0);
    animGroup.add(lowerBolster);
    lowerBolsterGeo.dispose();

    const chiselGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.014 * S],
        [0.024 * S, 0.014 * S],
        [0.018 * S, -0.052 * S],
        [-0.026 * S, -0.106 * S],
        [-0.048 * S, -0.098 * S],
        [-0.032 * S, -0.042 * S]
    ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const pommelChisel = markNamedPart(makeMesh('pommel_pry_wedge', chiselGeo, matSteel));
    pommelChisel.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelChisel);
    chiselGeo.dispose();

    const upperBolsterY = gripRes.topY + 0.018 * S;
    const upperBolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.024 * S],
        [0.062 * S, -0.024 * S],
        [0.076 * S, 0.004 * S],
        [0.046 * S, 0.032 * S],
        [-0.048 * S, 0.032 * S]
    ], 0.072 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const upperBolster = markNamedPart(makeMesh('grip_upper_bolster', upperBolsterGeo, matDarkIron));
    upperBolster.position.set(0, upperBolsterY, 0);
    animGroup.add(upperBolster);
    upperBolsterGeo.dispose();

    const shaftStartY = upperBolsterY + 0.022 * S;
    const shaftMidY = shaftStartY + L.shaftLen * 0.5;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX, L.shaftLen + 0.03 * S, L.shaftDepthZ, 0.013 * S, {
        segments: 2, smoothness: 2.5, taper: 1.08, taperAnchor: 'bottom'
    }), 0.12);
    const shaftMesh = markNamedPart(makeMesh('crowbar_main_shaft', shaftGeo, matCoat));
    shaftMesh.position.set(0, shaftMidY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 0.56, L.shaftLen * 0.88, L.shaftDepthZ + 0.014 * S, 0.009 * S, 2, 2.5));
    const spineMesh = markNamedPart(makeMesh('crowbar_inner_tang', spineGeo, matDarkIron));
    spineMesh.position.set(0, shaftMidY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.022 * S, L.shaftLen * 0.46, L.shaftDepthZ * 0.56, 0.008 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fullerMesh = makeMesh(`shaft_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matDarkIron);
        fullerMesh.position.set(sx * (L.shaftThickX * 0.5 + 0.002 * S), shaftMidY - 0.03 * S, 0);
        animGroup.add(fullerMesh);
        fullerGeo.dispose();
    }

    const collarY = shaftStartY + L.shaftLen - L.collarH * 0.36;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarDepthZ, 0.014 * S, 2, 2.55), 0.14);
    const collarMesh = markNamedPart(makeMesh('breach_collar_housing', collarGeo, matDarkIron));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.collarThickX * 0.5 + 0.002 * S), collarY + sy * (L.collarH * 0.34), -L.collarDepthZ * 0.28);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_bar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.fillStyle = pal.coat;
        for (let i = 0; i < 4; i++) {
            const bx = 22 + i * 56;
            ctx2d.beginPath();
            ctx2d.moveTo(bx, 22);
            ctx2d.lineTo(bx + 30, 22);
            ctx2d.lineTo(bx + 12, 66);
            ctx2d.lineTo(bx - 18, 66);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 82, w - 36, h - 108);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BRCH-04', w * 0.5, h * 0.64, w - 56);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20 });

    mountSurfaceDecal('collar_stencil_l', collarMesh, stencilMat, [0.052 * S, 0.068 * S], {
        face: '+x', offsetUV: [0.012 * S, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('collar_stencil_r', collarMesh, stencilMat, [0.052 * S, 0.068 * S], {
        face: '-x', offsetUV: [-0.012 * S, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const beaconFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const beaconFrame = markNamedPart(makeMesh('beacon_pod_frame', beaconFrameGeo, matCoat));
    beaconFrame.position.set(0, collarY, L.collarDepthZ * 0.5 + 0.006 * S);
    animGroup.add(beaconFrame);
    beaconFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY, L.collarDepthZ * 0.5 + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('beacon_status_core', beaconLensGeo, matBeacon, false));
    beaconLensGeo.dispose();

    const headBaseY = collarY + L.collarH * 0.34;
    const swanNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0],
        [-0.038 * S, 0.072 * S],
        [-0.014 * S, 0.156 * S],
        [0.052 * S, 0.212 * S],
        [0.136 * S, 0.218 * S],
        [0.194 * S, 0.174 * S],
        [0.212 * S, 0.132 * S],
        [0.174 * S, 0.110 * S],
        [0.128 * S, 0.150 * S],
        [0.072 * S, 0.152 * S],
        [0.034 * S, 0.110 * S],
        [0.032 * S, 0]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const swanNeckMesh = markNamedPart(makeMesh('crowbar_swan_neck', swanNeckGeo, matCoat));
    swanNeckMesh.position.set(0, headBaseY, 0);
    animGroup.add(swanNeckMesh);
    swanNeckGeo.dispose();

    const clawTineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.164 * S, 0.146 * S],
        [0.204 * S, 0.162 * S],
        [0.256 * S, 0.104 * S],
        [0.244 * S, 0.088 * S],
        [0.184 * S, 0.116 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.18);
    for (const sx of [-1, 1]) {
        const tine = markNamedPart(makeMesh(`crowbar_claw_tine_${sx > 0 ? 'l' : 'r'}`, clawTineGeo, matSteel));
        tine.position.set(sx * 0.020 * S, headBaseY, 0);
        animGroup.add(tine);
    }
    clawTineGeo.dispose();

    const pollNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.028 * S],
        [-0.118 * S, 0.022 * S],
        [-0.126 * S, 0.094 * S],
        [-0.022 * S, 0.102 * S]
    ], L.headThickX * 0.90, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const pollNeck = markNamedPart(makeMesh('halligan_hammer_poll', pollNeckGeo, matDarkIron));
    pollNeck.position.set(0, headBaseY, 0);
    animGroup.add(pollNeck);
    pollNeckGeo.dispose();

    const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.12, 0.088 * S, 0.032 * S, 0.010 * S, 2, 2.4), 0.16);
    const pollFace = markNamedPart(makeMesh('halligan_striker_face', pollFaceGeo, matSteel));
    pollFace.position.set(0, headBaseY + 0.058 * S, -0.128 * S);
    animGroup.add(pollFace);
    pollFaceGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX + 0.018 * S, 0.072 * S, 0.082 * S, 0.012 * S, 2, 2.5));
    const gussetMesh = markNamedPart(makeMesh('head_reinforce_gusset', gussetGeo, matDarkIron));
    gussetMesh.position.set(0, headBaseY + 0.056 * S, -0.004 * S);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`head_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * ((L.headThickX + 0.018 * S) * 0.5 + 0.001 * S), headBaseY + 0.056 * S, -0.004 * S + sz * 0.022 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (hasSerratedGuard) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.145 * S, 0.028 * S, 0.008 * S, 2, 2.4));
        const guardRail = markNamedPart(makeMesh('serrated_breach_flange', railGeo, matDarkIron));
        guardRail.position.set(0, shaftMidY + 0.04 * S, L.shaftDepthZ * 0.5 + 0.010 * S);
        animGroup.add(guardRail);
        railGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.014 * S],
            [0.026 * S, -0.004 * S],
            [0.022 * S, 0.012 * S],
            [0, 0.016 * S]
        ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
        for (let i = 0; i < 3; i++) {
            const tooth = makeMesh(`breach_tooth_${i + 1}`, toothGeo, matSteel);
            tooth.position.set(0, shaftMidY - 0.005 * S + i * 0.042 * S, L.shaftDepthZ * 0.5 + 0.018 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('pommel_lanyard_ring', ringGeo, matSteel));
        pommelRing.position.set(0, lowerBolsterY - 0.016 * S, 0.036 * S);
        pommelRing.rotation.y = Math.PI * 0.5;
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowerBolsterY - 0.026 * S, 0.042 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('tactical_lanyard_cord', [
            [0, 0, 0],
            [0.006 * S, -0.062 * S, 0.016 * S],
            [0.010 * S, -0.128 * S, 0.008 * S]
        ], [0.009 * S, 0.011 * S, 0.008 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4));
        const bead = makeMesh('lanyard_toggle_bead', beadGeo, matDarkIron);
        bead.position.set(...lanyard.tipLocalPos);
        lanyard.tipBone.add(bead);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.34, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headBaseY + 0.14 * S, 0.23 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_crowbar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([swanNeckMesh, pollFace], { name: 'col_crowbar_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}