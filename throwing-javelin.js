// Asset: throwing_javelin | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: #7 projectile_ammo (heavy_javelin) | Rig: projectile_flight | Pivot: center (+Z flight)
export const meta = {
    id: 'throwing_javelin',
    name: 'Throwing Javelin',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'heavy_javelin', 'throwable'],
    sceneTags: ['projectile', 'javelin', 'throwing_spear', 'heavy_javelin', 'pilum', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spartan_bronze', options: ['spartan_bronze', 'imperial_steel', 'obsidian_hunt'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'barbed_leaf', options: ['barbed_leaf', 'armor_piercing', 'runic_winged'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.10, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasThrowingCord: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spartan Barbed Javelin',
            values: { colorway: 'spartan_bronze', warheadStyle: 'barbed_leaf', shaftLength: 0.96, finCount: 3, hasThrowingCord: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Piercer',
            values: { colorway: 'obsidian_hunt', warheadStyle: 'armor_piercing', shaftLength: 0.78, finCount: 3, hasThrowingCord: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Winged Pilum',
            values: { colorway: 'imperial_steel', warheadStyle: 'runic_winged', shaftLength: 1.10, finCount: 4, hasThrowingCord: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Luminous Runic Javelin',
            values: { colorway: 'spartan_bronze', warheadStyle: 'runic_winged', shaftLength: 0.96, finCount: 3, hasThrowingCord: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Fin Siege Dart',
            values: { colorway: 'imperial_steel', warheadStyle: 'armor_piercing', shaftLength: 0.92, finCount: 4, hasThrowingCord: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_pilum_bundle', 'spartan_round_shield', 'roman_pilum_rack', 'iron_javelin_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spartan_bronze', 'imperial_steel', 'obsidian_hunt'], 'spartan_bronze');
    const warheadStyle = pick(options.warheadStyle, ['barbed_leaf', 'armor_piercing', 'runic_winged'], 'barbed_leaf');
    const shaftLength = clamp(options.shaftLength, 0.78, 1.10, 0.96);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasThrowingCord = options.hasThrowingCord !== undefined ? Boolean(options.hasThrowingCord) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasThrowingCord, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: warheadStyle === 'runic_winged' ? 'epic' : 'rare'
    });

    const PALETTES = {
        spartan_bronze: {
            head: '#D8E0E8', collar: '#D4A24C', iron: '#3A414A',
            shaft: '#8B5A32', wrap: '#5A3A22', vane: '#C93B4B',
            cord: '#C9A875', glow: '#FF9E2C'
        },
        imperial_steel: {
            head: '#E4ECF2', collar: '#A8B5C4', iron: '#323842',
            shaft: '#6E4726', wrap: '#3B2820', vane: '#2F6FD6',
            cord: '#D8C39E', glow: '#00E5FF'
        },
        obsidian_hunt: {
            head: '#586270', collar: '#B8843E', iron: '#2A2F36',
            shaft: '#4E3828', wrap: '#382B24', vane: '#3B8C5A',
            cord: '#A68860', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spartan_bronze;

    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.017 * S,
        rCollar: 0.027 * S,
        rButt: 0.022 * S,
        rRivet: 0.0055 * S,
        headLen: (warheadStyle === 'armor_piercing' ? 0.23 : 0.21) * S,
        shankLen: 0.055 * S,
        collarLen: 0.095 * S,
        buttLen: 0.095 * S,
        vaneLen: 0.175 * S
    });

    const matHead = makeMat('mat_jav_head', 'metal_hardware', {
        color: pal.head, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCollar = makeMat('mat_jav_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_jav_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'uniform'
    });
    const matShaft = makeMat('mat_jav_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_jav_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_jav_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matCord = makeMat('mat_jav_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket', aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_jav_core', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.14,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spartan_bronze;
        if (matByName.mat_jav_head) matByName.mat_jav_head.color.set(p.head);
        if (matByName.mat_jav_collar) matByName.mat_jav_collar.color.set(p.collar);
        if (matByName.mat_jav_iron) matByName.mat_jav_iron.color.set(p.iron);
        if (matByName.mat_jav_shaft) matByName.mat_jav_shaft.color.set(p.shaft);
        if (matByName.mat_jav_wrap) matByName.mat_jav_wrap.color.set(p.wrap);
        if (matByName.mat_jav_vane) matByName.mat_jav_vane.color.set(p.vane);
        if (matByName.mat_jav_cord) matByName.mat_jav_cord.color.set(p.cord);
        if (matByName.mat_jav_core) {
            matByName.mat_jav_core.color.set(p.glow);
            setDayEmissive(matByName.mat_jav_core, p.glow, 0.28);
            setNightEmissive(matByName.mat_jav_core, p.glow, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + L.buttLen * 0.72;
    const shaftEndZ = L.halfL - L.headLen - L.shankLen;
    const bladeBaseZ = shaftEndZ + L.shankLen * 0.85;
    const tipZ = bladeBaseZ + L.headLen;
    const tailZ = -L.halfL - 0.02 * S;

    // Stage 3 base: tapered hardwood javelin shaft (thickest at forward balance point)
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.82, shaftStartZ],
        [L.rShaft * 0.94, shaftStartZ + 0.14 * S],
        [L.rShaft * 1.12, 0.04 * S],
        [L.rShaft * 1.06, shaftEndZ - L.collarLen * 0.3],
        [L.rShaft * 0.96, shaftEndZ + 0.01 * S],
        [0, shaftEndZ + 0.01 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('jav_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 2: sculpted socket ferrule collar bridging shaft to iron shank
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.05, 0],
        [L.rCollar * 0.92, 0.012 * S],
        [L.rCollar, L.collarLen * 0.32],
        [L.rCollar * 1.08, L.collarLen * 0.58],
        [L.rCollar * 0.88, L.collarLen * 0.86],
        [L.rShaft * 0.95, L.collarLen],
        [0, L.collarLen]
    ], 14), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('jav_ferrule_collar', collarGeo, matCollar));
    collar.position.set(0, 0, shaftEndZ - L.collarLen * 0.78);
    spinPivot.add(collar);
    collarGeo.dispose();

    // Recessed vents + chunky rivets on ferrule
    const ventGeo = makeRecessedPanel(0.018 * S, 0.044 * S, 0.014 * S, 0.0035 * S, 0.007 * S, 0.002 * S);
    const rivetGeo = makeSmoothBlob(L.rRivet, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const vent = makeMesh(`jav_ferrule_vent_${i + 1}`, ventGeo, matIron);
        vent.position.set(Math.cos(a) * L.rCollar * 0.90, Math.sin(a) * L.rCollar * 0.90, shaftEndZ - L.collarLen * 0.34);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const ra = a + Math.PI * 0.25;
        const rivet = makeMesh(`jav_ferrule_rivet_${i + 1}`, rivetGeo, matCollar);
        rivet.position.set(Math.cos(ra) * L.rCollar * 0.92, Math.sin(ra) * L.rCollar * 0.92, shaftEndZ - L.collarLen * 0.60);
        rivet.rotation.set(0, 0, ra - Math.PI * 0.5);
        spinPivot.add(rivet);
    }
    ventGeo.dispose();
    rivetGeo.dispose();

    // Ferrule insignia decal
    const matInsignia = makeCanvasDecal('mat_jav_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A414A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30, transparent: false });
    mountSurfaceDecal('jav_legion_decal', collar, matInsignia, [0.022 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Iron neck shank between ferrule and warhead blade
    const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.82, 0],
        [L.rShaft * 0.62, L.shankLen * 0.45],
        [L.rShaft * 0.78, L.shankLen],
        [0, L.shankLen]
    ], 10), 0.12);
    shankGeo.rotateX(Math.PI * 0.5);
    const shank = markNamedPart(makeMesh('jav_shank_neck', shankGeo, matIron));
    shank.position.set(0, 0, shaftEndZ);
    spinPivot.add(shank);
    shankGeo.dispose();

    // Stage 1: Warhead variants
    const bladeWBase = warheadStyle === 'armor_piercing' ? 0.044 * S : (warheadStyle === 'runic_winged' ? 0.072 * S : 0.062 * S);
    const bladeWShoulder = warheadStyle === 'armor_piercing' ? 0.052 * S : (warheadStyle === 'runic_winged' ? 0.094 * S : 0.084 * S);
    const bladeThickX = warheadStyle === 'armor_piercing' ? 0.032 * S : 0.024 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, bladeWBase, bladeWShoulder, bladeThickX, 0.38), 0.16);
    bladeGeo.rotateX(Math.PI * 0.5);
    const mainBlade = markNamedPart(makeMesh('jav_warhead_blade', bladeGeo, matHead));
    mainBlade.position.set(0, 0, bladeBaseZ);
    spinPivot.add(mainBlade);
    bladeGeo.dispose();

    if (warheadStyle === 'barbed_leaf') {
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.022 * S], [0.068 * S, -0.044 * S], [0.052 * S, 0.026 * S], [0, 0.092 * S]
        ], 0.015 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.14);
        const bossGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.042 * S, 0.004 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const barb = makeMesh(`jav_warhead_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matHead);
            barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            barb.position.set(0, 0, bladeBaseZ + 0.052 * S);
            spinPivot.add(barb);

            const boss = makeMesh(`jav_shoulder_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matCollar);
            boss.position.set(sgn * 0.014 * S, 0, bladeBaseZ + 0.022 * S);
            spinPivot.add(boss);
        }
        barbGeo.dispose();
        bossGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.034 * S, 0.012 * S], [0.032 * S, 0.095 * S], [0, 0.145 * S]
        ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.15);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const flange = makeMesh(`jav_ap_flange_${i + 1}`, flangeGeo, matHead);
            flange.rotation.set(Math.PI * 0.5, 0, a);
            flange.position.set(0, 0, bladeBaseZ + 0.018 * S);
            spinPivot.add(flange);
        }
        flangeGeo.dispose();
        const impactRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCollar * 0.72, 0], [L.rCollar * 1.16, 0.008 * S],
            [L.rCollar * 1.16, 0.022 * S], [L.rCollar * 0.72, 0.030 * S], [0, 0.030 * S]
        ], 12), 0.14);
        impactRingGeo.rotateX(Math.PI * 0.5);
        const impactRing = makeMesh('jav_ap_impact_ring', impactRingGeo, matCollar);
        impactRing.position.set(0, 0, bladeBaseZ - 0.012 * S);
        spinPivot.add(impactRing);
        impactRingGeo.dispose();
    } else {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [0.078 * S, -0.034 * S], [0.088 * S, 0.012 * S],
            [0.056 * S, 0.058 * S], [0, 0.105 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.15);
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`jav_runic_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCollar);
            wing.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            wing.position.set(0, 0, bladeBaseZ + 0.038 * S);
            spinPivot.add(wing);

            const gem = makeMesh(`jav_wing_gem_${sgn > 0 ? 'l' : 'r'}`, gemGeo, matGlow, false);
            gem.position.set(sgn * 0.034 * S, 0, bladeBaseZ + 0.038 * S);
            spinPivot.add(gem);
        }
        wingGeo.dispose();
        gemGeo.dispose();
    }

    // Energy core pivot (localized rune collar + orbiting shards on runic_winged)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, shaftEndZ + L.shankLen * 0.45], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rCoreRing = warheadStyle === 'runic_winged' ? 0.044 * S : L.rShaft * 0.92;
    const coreRingGeo = new THREE.TorusGeometry(rCoreRing, 0.0055 * S, 8, 18);
    corePivot.add(makeMesh('jav_core_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();
    if (warheadStyle === 'runic_winged') {
        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const sh = makeMesh(`jav_core_shard_${i + 1}`, shardGeo, matGlow, false);
            sh.position.set(Math.cos(a) * (rCoreRing + 0.012 * S), Math.sin(a) * (rCoreRing + 0.012 * S), 0);
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    // Stage 3: Spiral leather grip wrap, bolster rings & reinforcement flutes
    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 7;
        const r = L.rShaft * 1.12 + 0.003 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.09 * S + t * 0.22 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0065 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('jav_grip_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.05, 0], [L.rShaft * 1.38, 0.005 * S],
        [L.rShaft * 1.38, 0.020 * S], [L.rShaft * 1.05, 0.025 * S], [0, 0.025 * S]
    ], 12), 0.12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.115 * S], [2, 0.125 * S], [3, shaftStartZ + L.vaneLen + 0.025 * S]]) {
        const band = makeMesh(`jav_shaft_band_${bi}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribLen = Math.max(0.14 * S, (shaftEndZ - L.collarLen) - 0.16 * S);
    const ribMidZ = 0.155 * S + ribLen * 0.5;
    const ribGeo = makeRoundedBox(0.0055 * S, 0.0055 * S, ribLen, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`jav_shaft_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(a) * (L.rShaft * 1.04), Math.sin(a) * (L.rShaft * 1.04), ribMidZ);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Optional amentum braided leather throwing cord loop
    if (hasThrowingCord) {
        const cordPts = [
            [0, -L.rShaft * 0.95, 0.015 * S],
            [0.014 * S, -L.rShaft * 1.95, -0.008 * S],
            [0.010 * S, -L.rShaft * 3.15, -0.048 * S],
            [-0.010 * S, -L.rShaft * 3.15, -0.088 * S],
            [-0.012 * S, -L.rShaft * 1.85, -0.068 * S],
            [0, -L.rShaft * 0.95, -0.022 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 18, 6, { profile: 'round' });
        spinPivot.add(markNamedPart(makeMesh('jav_throwing_cord', cordGeo, matCord)));
        cordGeo.dispose();

        const claspGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.4);
        const clasp = makeMesh('jav_cord_clasp', claspGeo, matCollar);
        clasp.position.set(0, -L.rShaft * 1.18, -0.004 * S);
        spinPivot.add(clasp);
        claspGeo.dispose();
    }

    // Stage 4: Helical stabilizer fins & heavy counterweight butt-spike (sauroter)
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.88, 0], [L.vaneLen, 0.040 * S],
        [L.vaneLen * 0.58, 0.052 * S], [L.vaneLen * 0.44, 0.032 * S],
        [L.vaneLen * 0.28, 0.046 * S], [0.018 * S, 0.018 * S]
    ], 0.0065 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.10);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`jav_stabilizer_fin_${i + 1}`, finGeo, matVane));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.08, 0, ang);
        fin.position.set(Math.cos(ang) * L.rShaft * 0.78, Math.sin(ang) * L.rShaft * 0.78, shaftStartZ + 0.022 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rButt * 0.42, 0],
        [L.rButt * 0.88, L.buttLen * 0.36],
        [L.rButt * 1.14, L.buttLen * 0.62],
        [L.rButt * 0.96, L.buttLen * 0.88],
        [L.rShaft * 0.90, L.buttLen],
        [0, L.buttLen]
    ], 14), 0.14);
    buttGeo.rotateX(Math.PI * 0.5);
    const buttSpike = markNamedPart(makeMesh('jav_butt_counterweight', buttGeo, matCollar));
    buttSpike.position.set(0, 0, -L.halfL);
    spinPivot.add(buttSpike);
    buttGeo.dispose();

    const lugGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.046 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const lug = makeMesh(`jav_butt_lug_${i + 1}`, lugGeo, matIron);
        lug.position.set(Math.cos(a) * L.rButt * 0.92, Math.sin(a) * L.rButt * 0.92, -L.halfL + L.buttLen * 0.62);
        lug.rotation.z = a - Math.PI * 0.5;
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const tailSocketGeo = makeRecessedPanel(L.rButt * 1.25, L.rButt * 1.25, 0.032 * S, 0.0045 * S, 0.018 * S, 0.0025 * S);
    const tailSocket = markNamedPart(makeMesh('jav_tail_socket', tailSocketGeo, matIron));
    tailSocket.rotation.y = Math.PI;
    tailSocket.position.set(0, 0, -L.halfL - 0.004 * S);
    spinPivot.add(tailSocket);
    tailSocketGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, tipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_javelin_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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