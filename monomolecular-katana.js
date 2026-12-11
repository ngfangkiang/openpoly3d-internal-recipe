// Asset: monomolecular_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Katana: Carbon Spine -> Brushed Alloy Blade -> Monomolecular Edge -> Tech Tsuba/Habaki -> Wrapped Tsuka + Thermal Spine

export const meta = {
    id: 'monomolecular_katana',
    name: 'Monomolecular Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'scifi', 'cyberpunk', 'monomolecular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasThermalSpine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Ronin Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.22, hasThermalSpine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.16, hasThermalSpine: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overdrive Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.30, hasThermalSpine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Overclock', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.94, guardWidth: 0.22, hasThermalSpine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Shinobi', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.82, guardWidth: 0.28, hasThermalSpine: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_ronin_operative', 'plasma_wakizashi', 'cyber_katana_sheath', 'holo_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.16, 0.30, 0.22);
    const hasThermalSpine = options.hasThermalSpine !== undefined ? Boolean(options.hasThermalSpine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasThermalSpine, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', spine: '#343B46', guard: '#6A7686', grip: '#2D323A', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#B8C4D8', spine: '#282638', guard: '#52496E', grip: '#2B2430', tassel: '#FF3B6B', glow: '#FF3B6B' },
        legendary: { blade: '#DCE4EC', spine: '#2A3038', guard: '#D4A24C', grip: '#2C2A2E', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.028 * S,
        guardX: guardWidth * 0.72 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.042 * S,
        rRivet: 0.009 * S,
        rCore: 0.026 * S,
        rRing: 0.020 * S
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matSpine = makeMat('mat_katana_spine', 'primary_surface', { color: pal.spine, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'carbon_weave' });
    const matGuard = makeMat('mat_katana_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_katana_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmissive = makeMat('mat_katana_mono_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_spine) matByName.mat_katana_spine.color.set(p.spine);
        if (matByName.mat_katana_guard) matByName.mat_katana_guard.color.set(p.guard);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_mono_glow) {
            matByName.mat_katana_mono_glow.color.set(g);
            setDayEmissive(matByName.mat_katana_mono_glow, g, 0.45);
            setNightEmissive(matByName.mat_katana_mono_glow, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    for (const [idx, sx] of [-1, 1].entries()) {
        const menuki = makeMesh(`tsuka_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matGuard);
        menuki.position.set(sx * (L.rGrip * 1.12), (idx === 0 ? 0.025 : -0.025) * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const guardY = gripRes.topY + 0.014 * S;
    const gX = L.guardX * 0.5;
    const gZ = L.guardW * 0.5;
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-gX * 0.58, -gZ], [gX * 0.58, -gZ],
        [gX, -gZ * 0.52], [gX, gZ * 0.52],
        [gX * 0.58, gZ], [-gX * 0.58, gZ],
        [-gX, gZ * 0.52], [-gX, -gZ * 0.52]
    ], L.guardH, 0.007 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const tsubaMesh = markNamedPart(makeMesh('weapon_tsuba', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, guardY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const tsubaRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardX * 0.78, L.guardH * 1.38, L.guardW * 0.76, 0.008 * S, 2, 2.4));
    const tsubaRim = makeMesh('tsuba_inner_collar', tsubaRimGeo, matSpine);
    tsubaRim.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(tsubaRim);
    tsubaRimGeo.dispose();

    const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardX * 0.44, L.guardH * 1.25, 0.028 * S, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`tsuba_vent_cap_${sz > 0 ? 'f' : 'b'}`, ventCapGeo, matSpine);
        cap.position.set(0, guardY, sz * (gZ - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`tsuba_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (gX * 0.68), guardY + L.guardH * 0.52, sz * (gZ * 0.52));
            animGroup.add(riv);
        }
    }
    ventCapGeo.dispose();
    rivetGeo.dispose();

    const habakiY = guardY + 0.056 * S;
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.38, 0.092 * S, 0.118 * S, 0.010 * S, 2, 2.5));
    const habakiMesh = markNamedPart(makeMesh('weapon_habaki', habakiGeo, matSpine));
    habakiMesh.position.set(0, habakiY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.058 * S, 0.088 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const clampMesh = makeMesh(`habaki_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matGuard);
        clampMesh.position.set(sx * (L.bladeThickX * 0.72), habakiY + 0.006 * S, 0);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const decalMat = makeCanvasDecal('mat_katana_serial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(22, 24, w - 44, 14);
        ctx2d.fillStyle = '#E8F1F8';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-09', w * 0.5, h * 0.54, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MONO-EDGE', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25 });
    mountSurfaceDecal('weapon_habaki_decal', habakiMesh, decalMat, [0.068 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.014 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, habakiY + 0.004 * S, 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_capacitor', coreGemGeo, matEmissive, false));
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.25, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, coreRingGeo, matGuard);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sx * (L.bladeThickX * 0.70), habakiY + 0.004 * S, 0.044 * S);
        animGroup.add(ring);
    }
    coreRingGeo.dispose();

    const bladeBaseY = habakiY + 0.020 * S;
    const bLen = L.bladeLen;
    const evalSpineU = (t) => (-0.046 - 0.056 * t * t) * S;
    const evalEdgeU = (t) => (0.048 - 0.042 * t * t) * S;
    const tipV = bLen;
    const tipU = -0.042 * S;

    const spinePts = [];
    const bodyPts = [];
    const edgePts = [];
    const segs = 7;
    for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * 0.86;
        const v = t * bLen;
        spinePts.push([evalSpineU(t), v]);
        bodyPts.push([evalSpineU(t) + 0.012 * S, v]);
        edgePts.push([evalEdgeU(t) - 0.022 * S, v]);
    }
    spinePts.push([evalSpineU(0.93) + 0.010 * S, bLen * 0.93]);
    bodyPts.push([tipU - 0.014 * S, bLen * 0.95]);
    edgePts.push([tipU - 0.010 * S, bLen * 0.94]);

    bodyPts.push([tipU, tipV]);
    edgePts.push([tipU + 0.008 * S, tipV + 0.006 * S]);

    for (let i = segs; i >= 0; i--) {
        const t = (i / segs) * 0.86;
        const v = t * bLen;
        const uMid = evalSpineU(t) * 0.45 + evalEdgeU(t) * 0.55;
        spinePts.push([uMid, v]);
        bodyPts.push([evalEdgeU(t) - 0.006 * S, v]);
        edgePts.push([evalEdgeU(t) + 0.008 * S, v]);
    }

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bladeThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bladeThickX * 0.74, 0.006 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const bodyMesh = markNamedPart(makeMesh('weapon_blade_body', bodyGeo, matBlade));
    bodyMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.34, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.12);
    const edgeMesh = markNamedPart(makeMesh('weapon_mono_edge', edgeGeo, matEmissive, false));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const fullerPts = [];
    for (let i = 0; i <= 5; i++) {
        const t = 0.08 + (i / 5) * 0.64;
        fullerPts.push([0, bladeBaseY + t * bLen, evalSpineU(t) * 0.65 + evalEdgeU(t) * 0.35]);
    }
    const fullerGeo = makeTaperedTube(fullerPts, 0.0065 * S, 12, 6, { profile: 'd_trim' });
    for (const sx of [-1, 1]) {
        const fuller = makeMesh(`blade_fuller_rail_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matGuard);
        fuller.position.set(sx * (L.bladeThickX * 0.42), 0, 0);
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6);
    for (const sx of [-1, 1]) {
        for (const t of [0.12, 0.36, 0.60]) {
            const bolt = makeMesh(`blade_spine_bolt_${sx > 0 ? 'l' : 'r'}_${Math.round(t * 100)}`, boltGeo, matGuard);
            bolt.position.set(sx * (L.bladeThickX * 0.50), bladeBaseY + t * bLen, evalSpineU(t) + 0.016 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    if (hasThermalSpine) {
        const capPackY = bladeBaseY + bLen * 0.18;
        const capPackZ = evalSpineU(0.18) - 0.018 * S;
        const capPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.48, 0.16 * S, 0.056 * S, 0.010 * S, 2, 2.5));
        const capPack = markNamedPart(makeMesh('weapon_capacitor_pack', capPackGeo, matSpine));
        capPack.position.set(0, capPackY, capPackZ);
        animGroup.add(capPack);
        capPackGeo.dispose();

        for (const sx of [-1, 1]) {
            const ventGeo = makeRecessedPanel(0.016 * S, 0.10 * S, 0.036 * S, 0.006 * S, 0.008 * S, 0.002 * S, {
                upAxis: sx > 0 ? '+x' : '-x'
            });
            const vent = makeMesh(`capacitor_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matGuard);
            vent.position.set(sx * (L.bladeThickX * 0.74 + 0.004 * S), capPackY, capPackZ);
            animGroup.add(vent);
            ventGeo.dispose();
        }

        const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.72, 0.055 * S, 0.018 * S, 0.004 * S, 2, 2.4));
        const led = makeMesh('capacitor_status_led', ledGeo, matEmissive, false);
        led.position.set(0, capPackY, capPackZ - 0.026 * S);
        animGroup.add(led);
        ledGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.24, 0.016 * S, 0.042 * S, 0.004 * S, 2, 2.4));
        for (let i = 0; i < 5; i++) {
            const t = 0.34 + i * 0.085;
            const fin = makeMesh(`thermal_spine_fin_${i}`, finGeo, matGuard);
            fin.position.set(0, bladeBaseY + t * bLen, evalSpineU(t) - 0.006 * S);
            fin.rotation.x = -0.22;
            animGroup.add(fin);
        }
        finGeo.dispose();

        for (const sx of [-1, 1]) {
            const conduitPts = [
                [sx * (L.bladeThickX * 0.56), habakiY, -0.028 * S],
                [sx * (L.bladeThickX * 0.88), habakiY + 0.065 * S, capPackZ - 0.014 * S],
                [sx * (L.bladeThickX * 0.62), capPackY - 0.045 * S, capPackZ]
            ];
            const conduitGeo = makeTaperedTube(conduitPts, 0.0075 * S, 10, 6);
            animGroup.add(makeMesh(`plasma_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matBlade));
            conduitGeo.dispose();
        }
    }

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    if (roleProfile.enableTasselOrPlume || true) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_data_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.012 * S], [0.012 * S, -0.135 * S, -0.020 * S]
        ], [0.014 * S, 0.020 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + tipV, tipU], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_katana_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}