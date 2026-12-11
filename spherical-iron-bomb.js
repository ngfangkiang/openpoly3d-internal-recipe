// Asset: spherical_iron_bomb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky cast-iron spherical bomb with riveted straps, hazard medallion, braided skinned fuse & crackling ember core.

export const meta = {
    id: 'spherical_iron_bomb',
    name: 'Spherical Iron Bomb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'throwable_explosive', 'energy_core'],
    sceneTags: ['bomb', 'explosive', 'iron', 'pirate', 'dungeon', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_iron', options: ['classic_iron', 'crimson_pyro', 'brass_steampunk', 'arcane_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuseLength: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        hasIronStraps: { type: 'boolean', group: 'structure', default: true },
        hasCarryRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cast-Iron Bomb', values: { colorway: 'classic_iron', accentColor: '', fuseLength: 0.16, hasIronStraps: true, hasCarryRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Powder Bomb', values: { colorway: 'classic_iron', accentColor: '', fuseLength: 0.10, hasIronStraps: false, hasCarryRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Siege Keg-Bomb', values: { colorway: 'brass_steampunk', accentColor: '', fuseLength: 0.24, hasIronStraps: true, hasCarryRing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Lit Pyro Night Bomb', values: { colorway: 'crimson_pyro', accentColor: '#FF6B00', fuseLength: 0.18, hasIronStraps: true, hasCarryRing: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arcane Runebomb', values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', fuseLength: 0.14, hasIronStraps: false, hasCarryRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'powder_keg_barrel', 'pirate_flintlock_pistol', 'fuse_spark_vfx_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_iron', 'crimson_pyro', 'brass_steampunk', 'arcane_cobalt'], 'classic_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuseLength = clamp(options.fuseLength, 0.10, 0.24, 0.16);
    const hasIronStraps = options.hasIronStraps !== undefined ? Boolean(options.hasIronStraps) : true;
    const hasCarryRing = options.hasCarryRing !== undefined ? Boolean(options.hasCarryRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fuseLength, hasIronStraps, hasCarryRing, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_iron: { iron: '#353C46', trim: '#252A31', brass: '#D4A24C', rope: '#C9A878', ember: '#FF9E2C', badgeBg: '#2A2F38', badgeInk: '#FFF6E5' },
        crimson_pyro: { iron: '#4B282E', trim: '#2B1F24', brass: '#E2A642', rope: '#D4B07A', ember: '#FF5A1F', badgeBg: '#7A1F2B', badgeInk: '#FFF2D6' },
        brass_steampunk: { iron: '#463E38', trim: '#322B26', brass: '#DFAD52', rope: '#C29B66', ember: '#FFB347', badgeBg: '#3D3124', badgeInk: '#F5E6C8' },
        arcane_cobalt: { iron: '#2C3A52', trim: '#1E2738', brass: '#B8C4D0', rope: '#B8B0A0', ember: '#00E5FF', badgeBg: '#1D2D4A', badgeInk: '#D8F6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rBomb = 0.155 * S;
    const flatCut = 0.015 * S;
    const cy = rBomb - flatCut;
    const neckBaseY = cy + rBomb * 0.84;
    const neckH = 0.068 * S;
    const L = strictLayout({
        S,
        rBomb,
        flatCut,
        cy,
        neckBaseY,
        neckH,
        neckTopY: neckBaseY + neckH,
        rNeck: 0.048 * S,
        rBoss: 0.046 * S,
        fuseLen: fuseLength * S
    });

    const evalShellR = (y) => {
        const dy = y - L.cy;
        return Math.sqrt(Math.max(0.0001, L.rBomb * L.rBomb - dy * dy));
    };

    const matIron = makeMat('mat_bomb_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bomb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_bomb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_bomb_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matChar = makeMat('mat_bomb_char', 'stone_mineral', {
        color: '#1E2126', roughness: 0.92, metalness: 0.0
    });
    const matEmber = makeMat('mat_bomb_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.65,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_iron;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_bomb_iron) matByName.mat_bomb_iron.color.set(p.iron);
        if (matByName.mat_bomb_trim) matByName.mat_bomb_trim.color.set(p.trim);
        if (matByName.mat_bomb_brass) matByName.mat_bomb_brass.color.set(p.brass);
        if (matByName.mat_bomb_rope) matByName.mat_bomb_rope.color.set(p.rope);
        if (matByName.mat_bomb_ember) {
            matByName.mat_bomb_ember.color.set(eHex);
            setDayEmissive(matByName.mat_bomb_ember, eHex, 0.65);
            setNightEmissive(matByName.mat_bomb_ember, eHex, 1.85);
        }
    });

    // 1. Primary Cast-Iron Sphere Shell (watertight, flat-seated base)
    const shellPairs = [[0, 0]];
    const shellSteps = 16;
    const topStopY = L.cy + L.rBomb * 0.96;
    for (let i = 0; i <= shellSteps; i++) {
        const t = i / shellSteps;
        const y = t * topStopY;
        shellPairs.push([evalShellR(y), y]);
    }
    shellPairs.push([0, topStopY]);
    const shellGeo = makeLatheProfile(shellPairs, 24);
    const shellMesh = markNamedPart(makeMesh('bomb_iron_shell', shellGeo, matIron));
    animGroup.add(shellMesh);
    shellGeo.dispose();

    // Heavy cast base plinth ring grounding the bomb
    const rFoot = evalShellR(0.002 * S);
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rFoot + 0.016 * S, 0], [rFoot + 0.018 * S, 0.014 * S],
        [rFoot + 0.008 * S, 0.022 * S], [rFoot * 0.85, 0.022 * S], [0, 0.010 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('bomb_base_foot', footGeo, matTrim)));
    footGeo.dispose();

    // Equator forged iron band + 8 chunky dome rivets
    const bandHalfH = 0.019 * S;
    const bandOuterR = L.rBomb + 0.013 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBomb - 0.008 * S, L.cy - bandHalfH],
        [bandOuterR - 0.003 * S, L.cy - bandHalfH],
        [bandOuterR, L.cy - bandHalfH * 0.65],
        [bandOuterR, L.cy + bandHalfH * 0.65],
        [bandOuterR - 0.003 * S, L.cy + bandHalfH],
        [L.rBomb - 0.008 * S, L.cy + bandHalfH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('bomb_equator_band', bandGeo, matTrim)));
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`bomb_equator_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (bandOuterR - 0.001 * S), L.cy, Math.sin(ang) * (bandOuterR - 0.001 * S));
        animGroup.add(riv);
    }

    // 2. Stepped Fuse Chimney Neck, Hex Collar Nut & Recessed Bore
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckBaseY - 0.020 * S],
        [L.rNeck * 1.48, L.neckBaseY - 0.020 * S],
        [L.rNeck * 1.48, L.neckBaseY + 0.012 * S],
        [L.rNeck * 1.12, L.neckBaseY + 0.024 * S],
        [L.rNeck * 1.06, L.neckTopY - 0.016 * S],
        [L.rNeck * 1.24, L.neckTopY - 0.010 * S],
        [L.rNeck * 1.24, L.neckTopY],
        [L.rNeck * 0.72, L.neckTopY],
        [L.rNeck * 0.64, L.neckTopY - 0.014 * S],
        [0, L.neckTopY - 0.014 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('bomb_fuse_neck', neckGeo, matTrim)));
    neckGeo.dispose();

    const hexNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.neckBaseY + 0.026 * S],
        [L.rNeck * 1.32, L.neckBaseY + 0.028 * S],
        [L.rNeck * 1.32, L.neckBaseY + 0.050 * S],
        [L.rNeck * 0.95, L.neckBaseY + 0.052 * S]
    ], 6));
    animGroup.add(markNamedPart(makeMesh('bomb_neck_hex_nut', hexNutGeo, matBrass)));
    hexNutGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, L.neckTopY - 0.018 * S], [L.rNeck * 0.66, L.neckTopY - 0.018 * S],
        [L.rNeck * 0.66, L.neckTopY - 0.008 * S], [0, L.neckTopY - 0.008 * S]
    ], 12);
    animGroup.add(makeMesh('bomb_fuse_bore', boreGeo, matChar));
    boreGeo.dispose();

    // 4 chunky collar bolts around the fuse chimney base
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const bolt = makeMesh(`bomb_neck_bolt_${i + 1}`, rivetGeo, matBrass);
        bolt.position.set(Math.cos(a) * L.rNeck * 1.36, L.neckBaseY + 0.010 * S, Math.sin(a) * L.rNeck * 1.36);
        animGroup.add(bolt);
    }

    // 3. Front Circular Hazard Medallion (+Z) & Rear Inspection Plate (-Z)
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rBoss, -0.016 * S], [L.rBoss, 0.006 * S],
        [L.rBoss * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 20));
    bossGeo.rotateX(Math.PI * 0.5);
    const frontBoss = markNamedPart(makeMesh('bomb_front_medallion', bossGeo, matBrass));
    frontBoss.position.set(0, L.cy, L.rBomb + 0.014 * S);
    animGroup.add(frontBoss);
    bossGeo.dispose();

    const matFrontDecal = makeCanvasDecal('mat_bomb_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy2 = h * 0.5, r = w * 0.45;
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy2, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy2, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized skull / blast emblem
        ctx2d.fillStyle = pal.badgeInk;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy2 - h * 0.06, w * 0.20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(cx - w * 0.11, cy2 + h * 0.06, w * 0.22, h * 0.14);
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.arc(cx - w * 0.075, cy2 - h * 0.06, w * 0.048, 0, Math.PI * 2);
        ctx2d.arc(cx + w * 0.075, cy2 - h * 0.06, w * 0.048, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(cx - w * 0.05, cy2 + h * 0.12, w * 0.025, h * 0.08);
        ctx2d.fillRect(cx + w * 0.025, cy2 + h * 0.12, w * 0.025, h * 0.08);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });
    mountSurfaceDecal('bomb_front_emblem_decal', frontBoss, matFrontDecal, [L.rBoss * 1.65, L.rBoss * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = makeRoundedBox(0.068 * S, 0.046 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const rearPlate = markNamedPart(makeMesh('bomb_rear_plate', rearPlateGeo, matTrim));
    rearPlate.position.set(0, L.cy, -(L.rBomb + 0.015 * S));
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const matRearDecal = makeCanvasDecal('mat_bomb_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(18, 18, w - 36, 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });
    mountSurfaceDecal('bomb_rear_stencil_decal', rearPlate, matRearDecal, [0.056 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Optional Crossed Meridian Iron Straps (Structure Knob 1)
    if (hasIronStraps) {
        const clampGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pts = [];
            for (let k = 0; k <= 10; k++) {
                const y = 0.014 * S + (k / 10) * (L.neckBaseY + 0.006 * S - 0.014 * S);
                const r = evalShellR(y) + 0.0055 * S;
                pts.push([c * r, y, s * r]);
            }
            const strapGeo = makeTaperedTube(pts, 0.009 * S, 14, 6, { profile: 'strap', aspect: 0.38 });
            animGroup.add(markNamedPart(makeMesh(`bomb_meridian_strap_${i + 1}`, strapGeo, matTrim)));
            strapGeo.dispose();

            const clampY = L.cy + L.rBomb * 0.58;
            const clampR = evalShellR(clampY) + 0.006 * S;
            const clampMesh = makeMesh(`bomb_strap_clamp_${i + 1}`, clampGeo, matBrass);
            clampMesh.position.set(c * clampR, clampY, s * clampR);
            clampMesh.rotation.set(0, -ang + Math.PI * 0.5, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 5. Optional Forged Carry Ring (+X) & Brass Safety Latch (-X) (Structure Knob 2 · Hero Asymmetry)
    if (hasCarryRing) {
        const lugY = L.cy + L.rBomb * 0.44;
        const lugR = evalShellR(lugY);
        const lugGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.026 * S, 0.005 * S, 2, 2.4);
        const lug = markNamedPart(makeMesh('bomb_carry_lug', lugGeo, matTrim));
        lug.position.set(lugR - 0.004 * S, lugY, 0);
        animGroup.add(lug);
        lugGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.0072 * S, 8, 18);
        const ring = markNamedPart(makeMesh('bomb_carry_ring', ringGeo, matBrass));
        ring.position.set(lugR + 0.028 * S, lugY - 0.022 * S, 0);
        ring.rotation.set(0, Math.PI * 0.5, 0.32);
        animGroup.add(ring);
        ringGeo.dispose();

        const latchY = L.cy + L.rBomb * 0.56;
        const latchR = evalShellR(latchY);
        const latchHousingGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5);
        const latchHousing = markNamedPart(makeMesh('bomb_safety_latch', latchHousingGeo, matBrass));
        latchHousing.position.set(-(latchR - 0.004 * S), latchY, 0.012 * S);
        animGroup.add(latchHousing);
        latchHousingGeo.dispose();

        const pinRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 14);
        const pinRing = makeMesh('bomb_safety_pin_ring', pinRingGeo, matBrass);
        pinRing.position.set(-(latchR + 0.018 * S), latchY + 0.006 * S, 0.012 * S);
        pinRing.rotation.set(0, Math.PI * 0.5, -0.25);
        animGroup.add(pinRing);
        pinRingGeo.dispose();
    }

    rivetGeo.dispose();

    // 6. Braided Skinned Rope Fuse & Wire Binding
    const wirePts = [];
    for (let k = 0; k <= 18; k++) {
        const t = k / 18;
        const ang = t * Math.PI * 4.5;
        const r = 0.0165 * S;
        wirePts.push([Math.cos(ang) * r, L.neckTopY - 0.008 * S + t * 0.022 * S, Math.sin(ang) * r]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0032 * S, 18, 6);
    animGroup.add(makeMesh('bomb_fuse_wire_wrap', wireGeo, matBrass));
    wireGeo.dispose();

    const fusePivot = markNamedPart(mountPivotAtLocal('fuse_pivot', animGroup, [0, L.neckTopY - 0.014 * S, 0], {
        role: 'fuse_chain', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));

    const fusePts = [
        [0, 0, 0],
        [0.010 * S, L.fuseLen * 0.36, 0.008 * S],
        [0.036 * S, L.fuseLen * 0.74, 0.030 * S],
        [0.068 * S, L.fuseLen, 0.054 * S]
    ];
    const fuseRig = makeSkinnedTube('bomb_rope_fuse', fusePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.0105 * S], matRope, {
        boneCount: 3, bonePrefix: 'fuse', parent: fusePivot, tubularSeg: 16, radialSeg: 8
    });
    markNamedPart(fuseRig.mesh);

    // 7. Crackling Ember & Spark Cluster (Energy Core Pivot on Fuse Tip)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fuseRig.tipBone, fuseRig.tipLocalPos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const charGeo = makeSmoothBlob(0.0135 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, seed: 7 });
    const charMesh = makeMesh('bomb_fuse_char', charGeo, matChar);
    charMesh.position.set(0, -0.006 * S, 0);
    corePivot.add(charMesh);
    charGeo.dispose();

    const emberGeo = makeSmoothBlob(0.0185 * S, { wSeg: 12, hSeg: 10, amp: 0.18, freq: 3.4, seed: 19 });
    const emberCore = markNamedPart(makeMesh('bomb_ember_core', emberGeo, matEmber, false));
    emberCore.position.set(0, 0.006 * S, 0);
    corePivot.add(emberCore);
    emberGeo.dispose();

    const spikeGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    for (let i = 0; i < 3; i++) {
        const spike = makeMesh(`bomb_spark_star_${i + 1}`, spikeGeo, matEmber, false);
        spike.position.set(0, 0.006 * S, 0);
        spike.scale.set(0.45, 2.2, 0.45);
        spike.rotation.set(i * 1.05, i * 0.85, i * 0.92 + 0.45);
        corePivot.add(spike);
    }
    spikeGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0));
    for (const [si, sx, sy, sz, ss] of [
        [1, 0.028, 0.026, 0.014, 1.0],
        [2, -0.026, 0.032, -0.012, 0.85],
        [3, 0.012, 0.042, -0.022, 0.72],
        [4, -0.018, 0.018, 0.028, 0.90]
    ]) {
        const shard = makeMesh(`bomb_spark_shard_${si}`, shardGeo, matEmber, false);
        shard.position.set(sx * S, sy * S, sz * S);
        shard.scale.setScalar(ss);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.cy, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('fuse_spark_fx', corePivot, [0, 0.008 * S, 0], [0, 0, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bomb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}