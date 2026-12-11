// Asset: chrome_magnum_revolver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'chrome_magnum_revolver',
    name: 'Chrome Magnum Revolver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rotary_cylinder', 'optic_ready'],
    sceneTags: ['weapon', 'firearm', 'revolver', 'magnum', 'chrome', 'sidearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_chrome', options: ['polished_chrome', 'gunmetal_noir', 'royal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.16, max: 0.40, step: 0.04 },
        cylinderSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'vented_rib', options: ['classic', 'vented_rib', 'tactical_scope'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chrome .44 Magnum', values: { finish: 'polished_chrome', accentColor: '', barrelLength: 0.28, cylinderSize: 1.0, attachmentStyle: 'vented_rib', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snub-Nose Detective', values: { finish: 'gunmetal_noir', accentColor: '', barrelLength: 0.16, cylinderSize: 0.88, attachmentStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Scoped Hand Cannon', values: { finish: 'royal_brass', accentColor: '', barrelLength: 0.40, cylinderSize: 1.18, attachmentStyle: 'tactical_scope', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Magnum', values: { finish: 'polished_chrome', accentColor: '#00E5FF', barrelLength: 0.32, cylinderSize: 1.05, attachmentStyle: 'tactical_scope', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frontier Heavy', values: { finish: 'royal_brass', accentColor: '#FF9E2C', barrelLength: 0.24, cylinderSize: 1.12, attachmentStyle: 'classic', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['magnum_ammo_box', 'tactical_holster_belt', 'cyber_target_dummy', 'brass_speedloader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_chrome', 'gunmetal_noir', 'royal_brass'], 'polished_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.40, 0.28);
    const cylinderSize = clamp(options.cylinderSize, 0.85, 1.2, 1.0);
    const attachmentStyle = pick(options.attachmentStyle, ['classic', 'vented_rib', 'tactical_scope'], 'vented_rib');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, cylinderSize, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        polished_chrome: { chrome: '#D6DEE6', dark: '#2E343D', brass: '#D4A24C', wood: '#6E3F24', scope: '#3A414A', glow: '#39FF88' },
        gunmetal_noir: { chrome: '#586270', dark: '#232830', brass: '#C49A4A', wood: '#4A2B1A', scope: '#2A3038', glow: '#FF9E2C' },
        royal_brass: { chrome: '#D9B25F', dark: '#332D28', brass: '#B8C4D0', wood: '#5A2820', scope: '#3D352E', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCylVal = 0.036 * S * cylinderSize;
    const cylYVal = 0.084 * S;
    const frameFrontZVal = 0.162 * S;
    const barrelLenVal = barrelLength * S;
    const muzzleZVal = frameFrontZVal + barrelLenVal;
    const barrelYVal = cylYVal + rCylVal * 0.54;
    const topStrapYVal = cylYVal + rCylVal + 0.015 * S;
    const frameFloorYVal = cylYVal - rCylVal - 0.013 * S;
    const shroudHVal = 0.038 * S;
    const shroudWVal = 0.036 * S;
    const hasRib = attachmentStyle === 'vented_rib';
    const hasScope = attachmentStyle === 'tactical_scope';
    const hasComp = hasRib || hasScope;

    const L = strictLayout({
        S,
        frameW: 0.044 * S,
        frameFrontZ: frameFrontZVal,
        cylZ: 0.094 * S,
        cylY: cylYVal,
        cylLen: 0.082 * S,
        rCyl: rCylVal,
        rChamber: rCylVal * 0.23,
        rChamberOrbit: rCylVal * 0.54,
        rRim: rCylVal * 0.25,
        rArbor: 0.0085 * S,
        topStrapY: topStrapYVal,
        frameFloorY: frameFloorYVal,
        barrelLen: barrelLenVal,
        barrelY: barrelYVal,
        muzzleZ: muzzleZVal,
        shroudW: shroudWVal,
        shroudH: shroudHVal,
        rBarrel: 0.0165 * S,
        rBore: 0.0095 * S,
        rEjector: 0.0062 * S,
        rScope: 0.019 * S,
        rScrew: 0.0062 * S,
        hammerPivotY: cylYVal + 0.012 * S,
        hammerPivotZ: 0.022 * S,
        triggerPivotY: frameFloorYVal - 0.002 * S,
        triggerPivotZ: 0.076 * S,
        railTopY: Math.max(topStrapYVal + 0.012 * S, barrelYVal + shroudHVal * 0.5) + (hasScope ? 0.014 * S : hasRib ? 0.018 * S : 0.004 * S),
        railCenterZ: 0.145 * S
    });

    const matChrome = makeMat('mat_rev_chrome', 'primary_surface', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.94, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.14
    });
    const matDark = makeMat('mat_rev_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rev_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_rev_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matScope = makeMat('mat_rev_scope', 'metal_hardware', {
        color: pal.scope, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rev_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_rev_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rev_chrome) matByName.mat_rev_chrome.color.set(p.chrome);
        if (matByName.mat_rev_dark) matByName.mat_rev_dark.color.set(p.dark);
        if (matByName.mat_rev_brass) matByName.mat_rev_brass.color.set(p.brass);
        if (matByName.mat_rev_wood) matByName.mat_rev_wood.color.set(p.wood);
        if (matByName.mat_rev_scope) matByName.mat_rev_scope.color.set(p.scope);
        if (matByName.mat_rev_tritium) {
            matByName.mat_rev_tritium.color.set(g);
            setDayEmissive(matByName.mat_rev_tritium, g, 0.38);
            setNightEmissive(matByName.mat_rev_tritium, g, 1.55);
        }
    });

    // 1. Primary Sculpted Receiver Frame (open cylinder window via C-frame + top strap + front boss)
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.098 * S],
        [-0.012 * S, -0.096 * S],
        [0.022 * S, -0.022 * S],
        [0.036 * S, L.frameFloorY - 0.010 * S],
        [0.146 * S, L.frameFloorY - 0.010 * S],
        [0.146 * S, L.frameFloorY + 0.008 * S],
        [0.048 * S, L.frameFloorY + 0.008 * S],
        [0.046 * S, L.topStrapY - 0.006 * S],
        [0.014 * S, L.topStrapY + 0.006 * S],
        [-0.016 * S, L.cylY + 0.016 * S],
        [-0.030 * S, 0.026 * S],
        [-0.058 * S, -0.046 * S]
    ], L.frameW, 0.0065 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const frameMesh = markNamedPart(makeMesh('revolver_frame_main', frameGeo, matChrome));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Top strap bridging above cylinder window (stepped narrower to prevent coplanar z-fighting)
    const topStrapLen = L.frameFrontZ - 0.012 * S;
    const topStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.84, 0.022 * S, topStrapLen, 0.005 * S, 2, 2.5));
    const topStrap = markNamedPart(makeMesh('revolver_top_strap', topStrapGeo, matChrome));
    topStrap.position.set(0, L.topStrapY, 0.012 * S + topStrapLen * 0.5);
    animGroup.add(topStrap);
    topStrapGeo.dispose();

    // Front frame boss & barrel collar
    const bossH = (L.topStrapY + 0.008 * S) - (L.frameFloorY - 0.012 * S);
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.94, bossH, 0.034 * S, 0.006 * S, 2, 2.5));
    const frontBoss = markNamedPart(makeMesh('revolver_front_boss', bossGeo, matChrome));
    frontBoss.position.set(0, (L.frameFloorY - 0.012 * S) + bossH * 0.5, L.frameFrontZ - 0.010 * S);
    animGroup.add(frontBoss);
    bossGeo.dispose();

    // Recoil shield circular bolster behind cylinder
    const shieldGeo = makeLatheProfile([
        [0, 0], [L.rCyl * 0.96, 0], [L.rCyl * 0.98, 0.008 * S], [L.rCyl * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const recoilShield = markNamedPart(makeMesh('revolver_recoil_shield', shieldGeo, matDark));
    recoilShield.rotation.x = Math.PI * 0.5;
    recoilShield.position.set(0, L.cylY, 0.036 * S);
    animGroup.add(recoilShield);
    shieldGeo.dispose();

    // Crane yoke connecting lower front boss to cylinder arbor
    const craneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.62, 0.026 * S, 0.044 * S, 0.005 * S, 2, 2.4));
    const craneMesh = markNamedPart(makeMesh('revolver_crane_yoke', craneGeo, matDark));
    craneMesh.position.set(0, L.cylY - L.rCyl * 0.65, L.cylZ + L.cylLen * 0.48);
    animGroup.add(craneMesh);
    craneGeo.dispose();

    // Sculpted Trigger Guard Loop
    const guardPts = [
        [0, L.frameFloorY - 0.002 * S, 0.132 * S],
        [0, L.frameFloorY - 0.028 * S, 0.126 * S],
        [0, L.frameFloorY - 0.048 * S, 0.098 * S],
        [0, L.frameFloorY - 0.046 * S, 0.056 * S],
        [0, L.frameFloorY - 0.020 * S, 0.034 * S],
        [0, 0.016 * S, 0.020 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.0078 * S, 18, 8, { profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0] });
    const triggerGuard = markNamedPart(makeMesh('revolver_trigger_guard', guardGeo, matChrome));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    // 2. Ergonomic Walnut Grip Scales, Butt Cap, Lanyard Loop & Medallion
    const gripProfile2D = [
        [-0.053 * S, -0.094 * S],
        [-0.015 * S, -0.092 * S],
        [0.016 * S, -0.024 * S],
        [0.018 * S, 0.026 * S],
        [-0.016 * S, 0.042 * S],
        [-0.036 * S, 0.012 * S],
        [-0.055 * S, -0.048 * S]
    ];
    const gripPanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile2D, 0.016 * S, 0.0055 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.08);
    const gripPanelL = markNamedPart(makeMesh('revolver_grip_panel_l', gripPanelGeo, matWood));
    gripPanelL.position.set(L.frameW * 0.44, 0, 0);
    animGroup.add(gripPanelL);

    const gripPanelR = markNamedPart(makeMesh('revolver_grip_panel_r', gripPanelGeo, matWood));
    gripPanelR.position.set(-L.frameW * 0.44, 0, 0);
    animGroup.add(gripPanelR);
    gripPanelGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.18, 0.016 * S, 0.056 * S, 0.0045 * S, 2, 2.5));
    const buttCap = markNamedPart(makeMesh('revolver_grip_butt_cap', buttCapGeo, matBrass));
    buttCap.position.set(0, -0.098 * S, -0.034 * S);
    buttCap.rotation.x = 0.06;
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
    const lanyardRing = markNamedPart(makeMesh('revolver_lanyard_ring', lanyardGeo, matBrass));
    lanyardRing.position.set(0, -0.109 * S, -0.042 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardGeo.dispose();

    // Circular grip medallion decal (strictly clipCircle + shape: 'circle')
    const medallionMat = makeCanvasDecal('mat_rev_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.dark;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const rOuter = w * 0.28;
            const rInner = w * 0.13;
            const aMid = a + Math.PI / 6;
            if (i === 0) ctx2d.moveTo(w * 0.5 + Math.cos(a) * rOuter, h * 0.5 + Math.sin(a) * rOuter);
            else ctx2d.lineTo(w * 0.5 + Math.cos(a) * rOuter, h * 0.5 + Math.sin(a) * rOuter);
            ctx2d.lineTo(w * 0.5 + Math.cos(aMid) * rInner, h * 0.5 + Math.sin(aMid) * rInner);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });
    mountSurfaceDecal('revolver_grip_medallion_l', gripPanelL, medallionMat, [0.024 * S, 0.024 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, offsetUV: [0.008 * S, 0.012 * S], parent: animGroup
    });

    // 3. Articulated 6-Shot Fluted Cylinder under cylinder_pivot
    const cylPivot = markNamedPart(mountPivotAtLocal('cylinder_pivot', animGroup, [0, L.cylY, L.cylZ], {
        role: 'rotary_cylinder', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const halfCyl = L.cylLen * 0.5;
    const cylGeo = makeLatheProfile([
        [0, -halfCyl],
        [L.rCyl * 0.88, -halfCyl],
        [L.rCyl, -halfCyl + 0.005 * S],
        [L.rCyl, halfCyl - 0.007 * S],
        [L.rCyl * 0.90, halfCyl],
        [0, halfCyl]
    ], 24);
    const cylDrum = markNamedPart(makeMesh('revolver_cylinder_drum', cylGeo, matChrome));
    cylDrum.rotation.x = Math.PI * 0.5;
    cylPivot.add(cylDrum);
    cylGeo.dispose();

    const arborGeo = makeLatheProfile([
        [0, -halfCyl - 0.014 * S], [L.rArbor, -halfCyl - 0.014 * S],
        [L.rArbor, halfCyl + 0.014 * S], [0, halfCyl + 0.014 * S]
    ], 12);
    const cylArbor = markNamedPart(makeMesh('revolver_cylinder_arbor', arborGeo, matDark));
    cylArbor.rotation.x = Math.PI * 0.5;
    cylPivot.add(cylArbor);
    arborGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0075 * S * cylinderSize, 0.0075 * S * cylinderSize, L.cylLen * 0.68, 0.0025 * S, 2, 2.4));
    const chamberGeo = makeLatheProfile([
        [0, 0], [L.rChamber, 0], [L.rChamber, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const rimGeo = makeLatheProfile([
        [0, 0], [L.rRim, 0], [L.rRim, 0.0065 * S], [L.rRim * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 12);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI * 0.5;
        const cx = Math.cos(ang) * L.rChamberOrbit;
        const cy = Math.sin(ang) * L.rChamberOrbit;

        const chMesh = makeMesh(`revolver_chamber_bore_${i}`, chamberGeo, matDark);
        chMesh.rotation.x = Math.PI * 0.5;
        chMesh.position.set(cx, cy, halfCyl - 0.003 * S);
        cylPivot.add(chMesh);

        const rimMesh = makeMesh(`revolver_shell_rim_${i}`, rimGeo, matBrass);
        rimMesh.rotation.x = Math.PI * 0.5;
        rimMesh.position.set(cx, cy, -halfCyl - 0.005 * S);
        cylPivot.add(rimMesh);

        const fluteAng = ang + Math.PI / 6;
        const fluteMesh = makeMesh(`revolver_cyl_flute_${i}`, fluteGeo, matDark);
        fluteMesh.position.set(Math.cos(fluteAng) * (L.rCyl * 0.94), Math.sin(fluteAng) * (L.rCyl * 0.94), -0.002 * S);
        fluteMesh.rotation.z = fluteAng;
        cylPivot.add(fluteMesh);
    }
    fluteGeo.dispose();
    chamberGeo.dispose();
    rimGeo.dispose();

    // 4. Articulated Hammer & Trigger
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerPivotY, L.hammerPivotZ], {
        role: 'hammer_cock', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-46, 0] }
    }));
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.012 * S],
        [0.014 * S, -0.010 * S],
        [0.012 * S, 0.030 * S],
        [-0.006 * S, 0.044 * S],
        [-0.036 * S, 0.052 * S],
        [-0.042 * S, 0.040 * S],
        [-0.018 * S, 0.024 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const hammerMesh = markNamedPart(makeMesh('revolver_hammer_spur', hammerGeo, matDark));
    hammerPivot.add(hammerMesh);
    hammerGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.005 * S, 0.006 * S],
        [0.009 * S, 0.006 * S],
        [0.004 * S, -0.014 * S],
        [0.012 * S, -0.034 * S],
        [0.002 * S, -0.038 * S],
        [-0.008 * S, -0.018 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = markNamedPart(makeMesh('revolver_trigger_blade', triggerGeo, matBrass));
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();

    // Asymmetric hardware: Left-side thumb cylinder latch (+X) & Right-side domed screws (-X)
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.030 * S, 0.004 * S, 2, 2.4));
    const cylLatch = markNamedPart(makeMesh('revolver_cyl_latch', latchGeo, matDark));
    cylLatch.position.set(L.frameW * 0.52, L.cylY + 0.008 * S, 0.022 * S);
    animGroup.add(cylLatch);
    latchGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);
    const screwCoords = [
        [-L.frameW * 0.49, L.cylY - 0.020 * S, 0.020 * S],
        [-L.frameW * 0.49, L.frameFloorY + 0.004 * S, 0.068 * S],
        [-L.frameW * 0.49, L.frameFloorY + 0.004 * S, 0.132 * S]
    ];
    for (let i = 0; i < screwCoords.length; i++) {
        const sc = makeMesh(`revolver_frame_screw_${i}`, screwGeo, matDark);
        sc.position.set(screwCoords[i][0], screwCoords[i][1], screwCoords[i][2]);
        sc.scale.set(0.45, 1.0, 1.0);
        animGroup.add(sc);
    }
    screwGeo.dispose();

    // 5. Heavy Magnum Barrel Shroud, Underlug, Ejector Rod & Muzzle Crown (+Z bore clear)
    const barrelCenterZ = (L.frameFrontZ - 0.012 * S + L.muzzleZ) * 0.5;
    const barrelSpan = L.muzzleZ - (L.frameFrontZ - 0.012 * S);
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.shroudH, barrelSpan, 0.0075 * S, 2, 2.55));
    const barrelShroud = markNamedPart(makeMesh('revolver_barrel_shroud', shroudGeo, matChrome));
    barrelShroud.position.set(0, L.barrelY, barrelCenterZ);
    animGroup.add(barrelShroud);
    shroudGeo.dispose();

    const lugH = Math.max(0.024 * S, (L.barrelY - L.cylY) + 0.012 * S);
    const lugLen = barrelSpan * 0.88;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.76, lugH, lugLen, 0.006 * S, 2, 2.5));
    const underlug = markNamedPart(makeMesh('revolver_barrel_underlug', lugGeo, matChrome));
    underlug.position.set(0, L.barrelY - L.shroudH * 0.42 - lugH * 0.35, L.frameFrontZ - 0.006 * S + lugLen * 0.5);
    animGroup.add(underlug);
    lugGeo.dispose();

    // Side recessed flutes on barrel shroud (using makeRecessedPanel with upAxis '+x'/'-x')
    if (L.barrelLen >= 0.20 * S) {
        const flutePanelLen = L.barrelLen * 0.56;
        const flutePanelGeo = makeRecessedPanel(0.008 * S, L.shroudH * 0.42, flutePanelLen, 0.003 * S, 0.0035 * S, 0.0015 * S, { upAxis: '+x' });
        const fluteL = makeMesh('revolver_barrel_recess_l', flutePanelGeo, matDark);
        fluteL.position.set(L.shroudW * 0.48, L.barrelY, barrelCenterZ + 0.006 * S);
        animGroup.add(fluteL);
        flutePanelGeo.dispose();

        const flutePanelGeoR = makeRecessedPanel(0.008 * S, L.shroudH * 0.42, flutePanelLen, 0.003 * S, 0.0035 * S, 0.0015 * S, { upAxis: '-x' });
        const fluteR = makeMesh('revolver_barrel_recess_r', flutePanelGeoR, matDark);
        fluteR.position.set(-L.shroudW * 0.48, L.barrelY, barrelCenterZ + 0.006 * S);
        animGroup.add(fluteR);
        flutePanelGeoR.dispose();
    }

    // Ejector rod & knurled tip tucked under barrel
    const ejLen = Math.min(L.barrelLen * 0.68, 0.18 * S);
    const ejY = L.barrelY - L.shroudH * 0.5 - lugH * 0.44;
    const ejGeo = makeLatheProfile([
        [0, 0], [L.rEjector, 0], [L.rEjector, ejLen], [0, ejLen]
    ], 10);
    const ejectorRod = markNamedPart(makeMesh('revolver_ejector_rod', ejGeo, matDark));
    ejectorRod.rotation.x = Math.PI * 0.5;
    ejectorRod.position.set(0, ejY, L.frameFrontZ - 0.004 * S);
    animGroup.add(ejectorRod);
    ejGeo.dispose();

    const ejTipGeo = makeLatheProfile([
        [0, 0], [L.rEjector * 1.45, 0], [L.rEjector * 1.45, 0.016 * S], [L.rEjector * 0.95, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const ejectorTip = markNamedPart(makeMesh('revolver_ejector_tip', ejTipGeo, matBrass));
    ejectorTip.rotation.x = Math.PI * 0.5;
    ejectorTip.position.set(0, ejY, L.frameFrontZ - 0.004 * S + ejLen - 0.004 * S);
    animGroup.add(ejectorTip);
    ejTipGeo.dispose();

    // Recessed Muzzle Crown & Dark Bore (strictly terminating at L.muzzleZ)
    const crownGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rBarrel, -0.014 * S], [L.rBarrel * 1.06, -0.003 * S],
        [L.rBarrel * 0.92, 0], [L.rBore * 1.05, 0], [0, -0.002 * S]
    ], 18);
    const muzzleCrown = markNamedPart(makeMesh('revolver_muzzle_crown', crownGeo, matDark));
    muzzleCrown.rotation.x = Math.PI * 0.5;
    muzzleCrown.position.set(0, L.barrelY, L.muzzleZ);
    animGroup.add(muzzleCrown);
    crownGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rBore, -0.024 * S], [L.rBore, -0.001 * S], [0, -0.001 * S]
    ], 14);
    const barrelBore = markNamedPart(makeMesh('revolver_barrel_bore', boreGeo, matDark));
    barrelBore.rotation.x = Math.PI * 0.5;
    barrelBore.position.set(0, L.barrelY, L.muzzleZ);
    animGroup.add(barrelBore);
    boreGeo.dispose();

    // Barrel engraving stamp decal on +X outer face of front boss / barrel
    const stampMat = makeCanvasDecal('mat_rev_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.chrome;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('.44 MAG', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
    mountSurfaceDecal('revolver_barrel_stamp', barrelShroud, stampMat, [0.068 * S, 0.022 * S], {
        face: '+x', surfaceOffset: 0.004 * S, offsetUV: [0, 0], parent: animGroup
    });

    // 6. Structure Attachments: Ported Compensator, Vented Rib, or Tactical Pistol Scope
    if (hasComp) {
        const compLen = 0.048 * S;
        const compGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 1.18, L.shroudH * 1.16, compLen, 0.006 * S, 2, 2.5));
        const compMesh = markNamedPart(makeMesh('revolver_muzzle_comp', compGeo, matDark));
        compMesh.position.set(0, L.barrelY, L.muzzleZ - compLen * 0.5 - 0.005 * S);
        animGroup.add(compMesh);
        compGeo.dispose();

        const portGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 1.24, 0.011 * S, 0.012 * S, 0.0025 * S, 2, 2.3));
        for (let p = 0; p < 2; p++) {
            const port = makeMesh(`revolver_comp_port_${p}`, portGeo, matBrass);
            port.position.set(0, L.barrelY + 0.002 * S, L.muzzleZ - 0.020 * S - p * 0.018 * S);
            animGroup.add(port);
        }
        portGeo.dispose();
    }

    const barrelTopY = L.barrelY + L.shroudH * 0.5;
    let frontSightBaseY = barrelTopY;

    if (hasRib) {
        const ribStartZ = L.frameFrontZ + 0.006 * S;
        const ribEndZ = L.muzzleZ - 0.056 * S;
        const ribLen = Math.max(0.06 * S, ribEndZ - ribStartZ);
        const ribMidZ = ribStartZ + ribLen * 0.5;
        const ribBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.58, 0.009 * S, ribLen, 0.003 * S, 2, 2.5));
        const ribBar = markNamedPart(makeMesh('revolver_vented_rib_bar', ribBarGeo, matChrome));
        ribBar.position.set(0, barrelTopY + 0.014 * S, ribMidZ);
        animGroup.add(ribBar);
        ribBarGeo.dispose();

        const postCount = 4;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.46, 0.018 * S, 0.012 * S, 0.0025 * S, 2, 2.4));
        for (let i = 0; i < postCount; i++) {
            const t = i / (postCount - 1);
            const post = makeMesh(`revolver_rib_post_${i}`, postGeo, matDark);
            post.position.set(0, barrelTopY + 0.006 * S, ribStartZ + 0.010 * S + t * (ribLen - 0.020 * S));
            animGroup.add(post);
        }
        postGeo.dispose();
        frontSightBaseY = barrelTopY + 0.003 * S;
    }

    if (hasScope) {
        const railLen = 0.165 * S;
        const railZ = L.frameFrontZ + 0.012 * S;
        const railY = Math.max(L.topStrapY + 0.012 * S, barrelTopY + 0.005 * S);
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, railLen, 0.003 * S, 2, 2.5));
        const opticRail = markNamedPart(makeMesh('revolver_optic_rail', railGeo, matDark));
        opticRail.position.set(0, railY, railZ);
        animGroup.add(opticRail);
        railGeo.dispose();

        const scopeY = railY + 0.036 * S;
        const scopeLen = Math.min(0.195 * S, L.muzzleZ - 0.08 * S);
        const scopeHalf = scopeLen * 0.5;
        const scopeBodyGeo = makeLatheProfile([
            [0, -scopeHalf],
            [L.rScope * 1.15, -scopeHalf],
            [L.rScope * 1.18, -scopeHalf + 0.036 * S],
            [L.rScope * 0.82, -scopeHalf + 0.052 * S],
            [L.rScope * 0.82, scopeHalf - 0.054 * S],
            [L.rScope * 1.32, scopeHalf - 0.034 * S],
            [L.rScope * 1.32, scopeHalf],
            [0, scopeHalf]
        ], 20);
        const scopeBody = markNamedPart(makeMesh('revolver_tactical_scope', scopeBodyGeo, matScope));
        scopeBody.rotation.x = Math.PI * 0.5;
        scopeBody.position.set(0, scopeY, railZ + 0.008 * S);
        animGroup.add(scopeBody);
        scopeBodyGeo.dispose();

        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rScope * 2.15, 0.044 * S, 0.020 * S, 0.005 * S, 2, 2.4));
        for (const sz of [-0.042 * S, 0.046 * S]) {
            const ring = makeMesh(`revolver_scope_ring_${sz > 0 ? 'f' : 'r'}`, ringGeo, matDark);
            ring.position.set(0, railY + 0.022 * S, railZ + sz);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const turretGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.016 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const topTurret = makeMesh('revolver_scope_turret_top', turretGeo, matBrass);
        topTurret.position.set(0, scopeY + L.rScope * 0.72, railZ + 0.004 * S);
        animGroup.add(topTurret);

        const sideTurret = makeMesh('revolver_scope_turret_side', turretGeo, matBrass);
        sideTurret.rotation.z = -Math.PI * 0.5;
        sideTurret.position.set(L.rScope * 0.72, scopeY, railZ + 0.004 * S);
        animGroup.add(sideTurret);
        turretGeo.dispose();

        const lensFrontGeo = makeLatheProfile([
            [0, 0], [L.rScope * 1.08, 0], [L.rScope * 1.08, 0.004 * S], [0, 0.005 * S]
        ], 16);
        const lensFront = makeMesh('revolver_scope_lens_front', lensFrontGeo, matGlass, false);
        lensFront.rotation.x = Math.PI * 0.5;
        lensFront.position.set(0, scopeY, railZ + 0.008 * S + scopeHalf + 0.001 * S);
        animGroup.add(lensFront);
        lensFrontGeo.dispose();

        const reticleGeo = new THREE.TorusGeometry(L.rScope * 0.88, 0.0024 * S, 6, 16);
        const reticleRing = makeMesh('revolver_scope_glow_ring', reticleGeo, matGlow, false);
        reticleRing.position.set(0, scopeY, railZ + 0.008 * S - scopeHalf - 0.002 * S);
        animGroup.add(reticleRing);
        reticleGeo.dispose();
    }

    // 7. Iron Sights & Tritium Night Pips (Front Ramp + Rear Notch)
    const frontRampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.005 * S, 0.018 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 2 }), 0.12);
    const frontRamp = markNamedPart(makeMesh('revolver_front_sight_ramp', frontRampGeo, matDark));
    frontRamp.position.set(0, frontSightBaseY - 0.003 * S, L.muzzleZ - 0.026 * S);
    animGroup.add(frontRamp);
    frontRampGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const frontPip = makeMesh('revolver_front_sight_pip', pipGeo, matGlow, false);
    frontPip.position.set(0, frontSightBaseY + 0.012 * S, L.muzzleZ - 0.014 * S);
    animGroup.add(frontPip);

    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.013 * S, 0.020 * S, 0.003 * S, 2, 2.4));
    const rearSight = markNamedPart(makeMesh('revolver_rear_sight_base', rearSightGeo, matDark));
    rearSight.position.set(0, L.topStrapY + 0.011 * S, 0.036 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    for (const sx of [-1, 1]) {
        const rearPip = makeMesh(`revolver_rear_sight_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
        rearPip.position.set(sx * 0.0075 * S, L.topStrapY + 0.014 * S, 0.025 * S);
        animGroup.add(rearPip);
    }
    pipGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_revolver_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}