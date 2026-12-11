// Asset: tactical_combat_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi tactical tanto combat blade with articulated knuckle-bow, capacitor core_pivot & skinned paracord lanyard.
// Rig: handheld_showcase (grip-center [0,0,0], blade tip +Y, cutting edge +Z, spine -Z)

export const meta = {
    id: 'tactical_combat_blade',
    name: 'Tactical Combat Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'blade', 'knife', 'tactical', 'combat', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.58, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_tactical', options: ['minimal_stealth', 'knuckle_only', 'full_tactical'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Tanto', values: { rarity: 'epic', accentColor: '', bladeLength: 0.44, guardWidth: 0.16, tacticalKit: 'full_tactical', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth CQC Dagger', values: { rarity: 'rare', accentColor: '', bladeLength: 0.34, guardWidth: 0.12, tacticalKit: 'minimal_stealth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breacher Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.58, guardWidth: 0.22, tacticalKit: 'full_tactical', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Thermal Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.48, guardWidth: 0.16, tacticalKit: 'full_tactical', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Assault Knuckle Blade', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.40, guardWidth: 0.20, tacticalKit: 'knuckle_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_pulse_carbine', 'cyber_riot_shield', 'spec_ops_field_pack', 'tactical_medkit_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.34, 0.58, 0.44);
    const guardWidth = clamp(options.guardWidth, 0.12, 0.22, 0.16);
    const tacticalKit = pick(options.tacticalKit, ['minimal_stealth', 'knuckle_only', 'full_tactical'], 'full_tactical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, tacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#9BA6B2', guard: '#49525E', tang: '#2A3038', grip: '#2E333B', scaleMat: '#4D584B', lanyard: '#5C6B57', glow: '#2F81F7' },
        epic: { blade: '#B8C4D0', guard: '#3A414A', tang: '#232830', grip: '#252930', scaleMat: '#3F4B58', lanyard: '#D95B38', glow: '#00E5FF' },
        legendary: { blade: '#D2DCE6', guard: '#C89B42', tang: '#282C34', grip: '#262A32', scaleMat: '#3B3F4A', lanyard: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasKnuckleGuard = tacticalKit === 'knuckle_only' || tacticalKit === 'full_tactical';
    const hasLanyard = tacticalKit === 'full_tactical';

    const L = strictLayout({
        S,
        gripLen: 0.185 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.044 * S,
        guardThickX: 0.054 * S,
        ricassoW: 0.088 * S,
        ricassoH: 0.076 * S,
        ricassoThickX: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeW: 0.098 * S,
        bladeThickX: 0.032 * S,
        rBolt: 0.0075 * S,
        hasKnuckleGuard,
        hasLanyard
    });

    const matBlade = makeMat('mat_tcb_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_tcb_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matTang = makeMat('mat_tcb_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_tcb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matScale = makeMat('mat_tcb_scale', 'primary_surface', {
        color: pal.scaleMat, roughness: 0.68, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matLanyard = makeMat('mat_tcb_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matEmissive = makeMat('mat_tcb_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tcb_blade) matByName.mat_tcb_blade.color.set(p.blade);
        if (matByName.mat_tcb_guard) matByName.mat_tcb_guard.color.set(p.guard);
        if (matByName.mat_tcb_tang) matByName.mat_tcb_tang.color.set(p.tang);
        if (matByName.mat_tcb_scale) matByName.mat_tcb_scale.color.set(p.scaleMat);
        if (matByName.mat_tcb_lanyard) matByName.mat_tcb_lanyard.color.set(p.lanyard);
        if (matByName.mat_tcb_emissive) {
            matByName.mat_tcb_emissive.color.set(g);
            setDayEmissive(matByName.mat_tcb_emissive, g, 0.35);
            setNightEmissive(matByName.mat_tcb_emissive, g, 1.50);
        }
    });

    // 1. Ergonomic Tactical Grip & Side Scales (locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'tactical_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.gripLen * 0.72, L.rGrip * 1.68, 0.005 * S, 2, 2.4));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.008 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const gScale = makeMesh(`grip_scale_${sideTag}`, scaleGeo, matScale);
        gScale.position.set(sx * (L.rGrip * 0.96), 0, 0);
        animGroup.add(gScale);

        for (const [bi, by] of [-0.042 * S, 0.042 * S].entries()) {
            const bolt = makeMesh(`grip_bolt_${sideTag}_${bi}`, boltGeo, matBlade);
            bolt.position.set(sx * (L.rGrip * 0.96 + 0.007 * S), by, 0);
            animGroup.add(bolt);
        }
    }
    scaleGeo.dispose();

    const breakerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.019 * S, 0.036 * S, 6)));
    breakerGeo.rotateX(Math.PI);
    const pommelBreaker = markNamedPart(makeMesh('pommel_glass_breaker', breakerGeo, matTang));
    pommelBreaker.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelBreaker);
    breakerGeo.dispose();

    // 2. Oversized Sculpted Crossguard & Thumb Ramp
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardPts = [
        [-hw * 0.86, -0.014 * S],
        [-hw * 0.42, -0.022 * S],
        [hw * 0.48, -0.022 * S],
        [hw, -0.004 * S],
        [hw * 0.94, 0.024 * S],
        [hw * 0.44, 0.022 * S],
        [-hw * 0.36, 0.022 * S],
        [-hw * 0.92, 0.032 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('tactical_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    const thumbRamp = makeMesh('guard_thumb_ramp', rampGeo, matTang);
    thumbRamp.position.set(0, guardY + 0.026 * S, -hw * 0.52);
    thumbRamp.rotation.x = 0.28;
    animGroup.add(thumbRamp);
    rampGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const gCap = makeMesh(`guard_cap_${zTag}`, capGeo, matTang);
        gCap.position.set(0, guardY + (sz > 0 ? 0.006 * S : 0.012 * S), sz * (hw * 0.84));
        animGroup.add(gCap);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${zTag}`, boltGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.002 * S, sz * (hw * 0.48));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();

    // 3. Ricasso Bolster, Capacitor Core Pivot & 512px Tactical Stencils
    const ricassoY = guardY + 0.048 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.009 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('tactical_ricasso', ricassoGeo, matTang));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.016 * S, L.ricassoW * 0.94, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`ricasso_collar_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
        cheek.position.set(sx * (L.ricassoThickX * 0.5 + 0.002 * S), ricassoY + L.ricassoH * 0.36, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_tcb_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 38, w - 72, 22);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAC-09', w * 0.5, h * 0.48, w - 80);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MK.IV // EDGE', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.25 });

    mountSurfaceDecal('ricasso_stencil_l', ricasso, stencilMat, [L.ricassoW * 0.72, L.ricassoH * 0.52], {
        face: '+x', offsetUV: [0, -0.008 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('ricasso_stencil_r', ricasso, stencilMat, [L.ricassoW * 0.72, L.ricassoH * 0.52], {
        face: '-x', offsetUV: [0, -0.008 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('tactical_capacitor_core', coreGeo, matEmissive, false));
    coreGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`capacitor_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTang);
        bezel.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // 4. Chunky Faceted Tanto Blade, Fuller Channels & Thermal Edge Strips
    const bladeBaseY = ricassoY + L.ricassoH * 0.34;
    const bw = L.bladeW;
    const bl = L.bladeLen;
    const bladePts = [
        [-bw * 0.44, 0],
        [bw * 0.36, 0],
        [bw * 0.48, bl * 0.16],
        [bw * 0.56, bl * 0.68],
        [bw * 0.44, bl * 0.80],
        [bw * 0.08, bl],
        [-bw * 0.24, bl * 0.86],
        [-bw * 0.46, bl * 0.72]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('tactical_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, bl * 0.72, 0.022 * S, 0.005 * S, 2, 2.4));
    const spineMesh = markNamedPart(makeMesh('blade_spine_tang', spineGeo, matTang));
    spineMesh.position.set(0, bladeBaseY + bl * 0.36, -bw * 0.42);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, bl * 0.54, 0.024 * S, 0.003 * S, 2, 2.3));
    const thermalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, bl * 0.46, 0.009 * S, 0.0025 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const fuller = makeMesh(`blade_fuller_${sideTag}`, fullerGeo, matTang);
        fuller.position.set(sx * (L.bladeThickX * 0.50 + 0.002 * S), bladeBaseY + bl * 0.36, -bw * 0.04);
        animGroup.add(fuller);

        const thermal = makeMesh(`blade_thermal_strip_${sideTag}`, thermalGeo, matEmissive, false);
        thermal.position.set(sx * (L.bladeThickX * 0.50 + 0.006 * S), bladeBaseY + bl * 0.36, -bw * 0.04);
        animGroup.add(thermal);
    }
    fullerGeo.dispose();
    thermalGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.24, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`blade_vent_rib_${i}`, ribGeo, matGuard);
        rib.position.set(0, bladeBaseY + bl * (0.16 + i * 0.16), -bw * 0.30);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 5. Modular Tactical Structure Attachments (Knuckle-Bow, Sawback Serrations & Skinned Lanyard)
    if (L.hasKnuckleGuard) {
        const bowPts = [
            [0, guardY - 0.006 * S, hw * 0.80],
            [0, guardY - 0.055 * S, hw * 0.88 + 0.018 * S],
            [0, -0.025 * S, hw * 0.80 + 0.018 * S],
            [0, gripRes.pommelBottomY + 0.024 * S, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.015 * S, 0.018 * S, 0.018 * S, 0.015 * S], 18, 8, {
            profile: 'rect', aspect: 0.72, squareness: 0.75, normalHint: [1, 0, 0]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('tactical_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4));
        for (const [ki, ky] of [guardY - 0.068 * S, -0.018 * S].entries()) {
            const kLug = makeMesh(`knuckle_impact_lug_${ki}`, spikeGeo, matTang);
            kLug.position.set(0, ky, hw * 0.86 + 0.026 * S);
            animGroup.add(kLug);
        }
        spikeGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.74, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        for (let t = 0; t < 4; t++) {
            const tooth = makeMesh(`blade_sawback_tooth_${t}`, toothGeo, matBlade);
            tooth.position.set(0, bladeBaseY + bl * (0.22 + t * 0.12), -bw * 0.52);
            tooth.rotation.x = -0.35;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    boltGeo.dispose();

    if (L.hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('pommel_lanyard_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.024 * S, -0.012 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.028 * S, -0.012 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('tactical_lanyard', [
            [0, 0, 0], [0.007 * S, -0.062 * S, -0.014 * S], [0.012 * S, -0.132 * S, -0.020 * S]
        ], [0.0085 * S, 0.011 * S, 0.0075 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4));
        const bead = makeMesh('lanyard_tactical_bead', beadGeo, matGuard);
        bead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(bead);
        beadGeo.dispose();
    }

    // 6. Standard Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, bw * 0.08], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tactical_blade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}