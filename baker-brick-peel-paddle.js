// Asset: baker_brick_peel_paddle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi brick-oven baker's peel paddle with turned handle, forged brass shoe & branded crest.

export const meta = {
    id: 'baker_brick_peel_paddle',
    name: 'Baker Brick Peel Paddle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'bakery_tool'],
    sceneTags: ['tool', 'paddle', 'bakery', 'brick_oven', 'wood', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'charred_ash', 'maple_flour'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.96, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'full_forged', options: ['artisan_wood', 'brass_tip', 'full_forged'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Peel', values: { woodFinish: 'warm_oak', accentColor: '', shaftLength: 0.72, bladeWidth: 0.36, guardStyle: 'full_forged', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Artisan Counter Peel', values: { woodFinish: 'maple_flour', accentColor: '', shaftLength: 0.56, bladeWidth: 0.28, guardStyle: 'artisan_wood', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Brick-Oven Peel', values: { woodFinish: 'warm_oak', accentColor: '', shaftLength: 0.96, bladeWidth: 0.44, guardStyle: 'full_forged', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Kiln Peel', values: { woodFinish: 'charred_ash', accentColor: '#FF6B1A', shaftLength: 0.80, bladeWidth: 0.36, guardStyle: 'full_forged', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Pizza Shovel', values: { woodFinish: 'maple_flour', accentColor: '#FF9E2C', shaftLength: 0.64, bladeWidth: 0.44, guardStyle: 'brass_tip', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brick_hearth_bread_oven', 'artisan_sourdough_loaf', 'baker_flour_sack_cart', 'bakery_wooden_proofing_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'charred_ash', 'maple_flour'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.96, 0.72);
    const bladeWidth = clamp(options.bladeWidth, 0.28, 0.44, 0.36);
    const guardStyle = pick(options.guardStyle, ['artisan_wood', 'brass_tip', 'full_forged'], 'full_forged');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, bladeWidth, guardStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        warm_oak: { wood: '#A67244', darkWood: '#6E4726', grip: '#5A3A22', brass: '#D4A24C', iron: '#3A414A', strap: '#6A4125', ember: '#FF9E2C', brand: '#3D2412' },
        charred_ash: { wood: '#705440', darkWood: '#423026', grip: '#3A2820', brass: '#C48B3B', iron: '#2F353E', strap: '#4E3122', ember: '#FF6B1A', brand: '#23160E' },
        maple_flour: { wood: '#CFA372', darkWood: '#966A40', grip: '#6E482C', brass: '#D9AE5A', iron: '#4B535E', strap: '#7A4F2E', ember: '#FFB347', brand: '#4E3019' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const hasBrassTip = guardStyle === 'brass_tip' || guardStyle === 'full_forged';
    const hasFullForged = guardStyle === 'full_forged';

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.023 * S,
        rShaftMid: 0.026 * S,
        rShaftTop: 0.028 * S,
        throatLen: 0.14 * S,
        throatW: 0.14 * S,
        throatThickX: 0.044 * S,
        bladeW: bladeWidth * S,
        bladeLen: 0.42 * S,
        bladeThickX: 0.028 * S,
        scoopLen: 0.055 * S,
        rRivet: 0.0085 * S,
        rRing: 0.022 * S
    });

    const matWood = makeMat('mat_peel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_peel_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matGrip = makeMat('mat_peel_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matStrap = makeMat('mat_peel_strap', 'secondary_trim', { color: pal.strap, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_peel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_peel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matEmber = makeMat('mat_peel_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.14,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_peel_wood) matByName.mat_peel_wood.color.set(p.wood);
        if (matByName.mat_peel_dark_wood) matByName.mat_peel_dark_wood.color.set(p.darkWood);
        if (matByName.mat_peel_grip) matByName.mat_peel_grip.color.set(p.grip);
        if (matByName.mat_peel_strap) matByName.mat_peel_strap.color.set(p.strap);
        if (matByName.mat_peel_brass) matByName.mat_peel_brass.color.set(p.brass);
        if (matByName.mat_peel_iron) matByName.mat_peel_iron.color.set(p.iron);
        if (matByName.mat_peel_ember) {
            matByName.mat_peel_ember.color.set(g);
            setDayEmissive(matByName.mat_peel_ember, g, 0.25);
            setNightEmissive(matByName.mat_peel_ember, g, 1.45);
        }
    });

    // 1. Ergonomic lower handle centered at grip origin [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'peel_handle_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Long tapered hardwood shaft
    const shaftY0 = gripRes.topY - 0.015 * S;
    const shaftY1 = shaftY0 + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.06, L.shaftLen * 0.14],
        [L.rShaftMid, L.shaftLen * 0.52],
        [L.rShaftTop * 0.98, L.shaftLen * 0.88],
        [L.rShaftTop * 1.12, L.shaftLen],
        [0, L.shaftLen]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('peel_wood_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftY0, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Offhand balance grip sleeve + twin retaining rings
    const offhandY = shaftY0 + L.shaftLen * 0.46;
    const sleeveH = 0.14 * S;
    const sleeveGeo = makeLatheProfile([
        [0, -sleeveH * 0.5],
        [L.rShaftMid * 1.14, -sleeveH * 0.5],
        [L.rShaftMid * 1.22, -sleeveH * 0.25],
        [L.rShaftMid * 1.20, sleeveH * 0.25],
        [L.rShaftMid * 1.14, sleeveH * 0.5],
        [0, sleeveH * 0.5]
    ], 14);
    const sleeveMesh = markNamedPart(makeMesh('peel_offhand_sleeve', sleeveGeo, matGrip));
    sleeveMesh.position.set(0, offhandY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const ringBandGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rShaftMid * 1.28, -0.012 * S],
        [L.rShaftMid * 1.34, 0],
        [L.rShaftMid * 1.28, 0.012 * S],
        [0, 0.012 * S]
    ], 14);
    for (const [idx, ry] of [offhandY - sleeveH * 0.52, offhandY + sleeveH * 0.52].entries()) {
        const ringBand = makeMesh(`peel_offhand_ring_${idx}`, ringBandGeo, matBrass);
        ringBand.position.set(0, ry, 0);
        animGroup.add(ringBand);
    }
    ringBandGeo.dispose();

    // Throat reinforcement ferrule collar
    const collarY = shaftY1 - 0.018 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rShaftTop * 1.24, -0.026 * S],
        [L.rShaftTop * 1.38, -0.008 * S],
        [L.rShaftTop * 1.42, 0.014 * S],
        [L.rShaftTop * 1.32, 0.028 * S],
        [0, 0.028 * S]
    ], 14);
    const collarMesh = markNamedPart(makeMesh('peel_throat_collar', collarGeo, hasBrassTip ? matBrass : matDarkWood));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Sculpted flared paddle throat bridging shaft to broad blade
    const throatY0 = collarY + 0.012 * S;
    const bladeStartY = throatY0 + L.throatLen;
    const hTw = L.throatW * 0.5;
    const hBw = L.bladeW * 0.5;
    const throatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.rShaftTop * 1.15, 0],
        [L.rShaftTop * 1.15, 0],
        [hTw * 0.82, L.throatLen * 0.55],
        [hBw * 0.62, L.throatLen + 0.03 * S],
        [-hBw * 0.62, L.throatLen + 0.03 * S],
        [-hTw * 0.82, L.throatLen * 0.55]
    ], L.throatThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
    const throatMesh = markNamedPart(makeMesh('peel_throat_flare', throatGeo, matDarkWood));
    throatMesh.position.set(0, throatY0, 0);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    // 4. Wide chunky beveled wooden peel blade (spanned in +-Z, thickness along X)
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hBw * 0.56, -0.018 * S],
        [hBw * 0.56, -0.018 * S],
        [hBw, 0.085 * S],
        [hBw, L.bladeLen - 0.065 * S],
        [hBw * 0.84, L.bladeLen],
        [-hBw * 0.84, L.bladeLen],
        [-hBw, L.bladeLen - 0.065 * S],
        [-hBw, 0.085 * S]
    ], L.bladeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2 }), 0.10);
    const bladeMesh = markNamedPart(makeMesh('peel_blade_main', bladeGeo, matWood));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Tapered leading scoop lip at +Y tip
    const scoopY = bladeStartY + L.bladeLen - 0.012 * S;
    const scoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hBw * 0.84, 0],
        [hBw * 0.84, 0],
        [hBw * 0.72, L.scoopLen],
        [-hBw * 0.72, L.scoopLen]
    ], L.bladeThickX * 0.62, 0.0045 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const scoopMesh = markNamedPart(makeMesh('peel_scoop_lip', scoopGeo, matDarkWood));
    scoopMesh.position.set(0, scoopY, 0);
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    // Front (+X) subtle side edge-trim rails to frame the loaf deck
    const railLen = L.bladeLen * 0.66;
    const railGeo = makeRoundedBox(0.010 * S, railLen, 0.020 * S, 0.004 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`peel_deck_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matDarkWood);
        rail.position.set(L.bladeThickX * 0.5 + 0.002 * S, bladeStartY + L.bladeLen * 0.50, sz * (hBw - 0.022 * S));
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Back (-X) hardwood stiffener cleats for back-3/4 craftsmanship & anti-warp structure
    const cleatGeoLow = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, L.bladeW * 0.84, 0.007 * S, 2, 2.4), 0.08);
    const cleatLow = markNamedPart(makeMesh('peel_back_cleat_low', cleatGeoLow, matDarkWood));
    cleatLow.position.set(-(L.bladeThickX * 0.5 + 0.005 * S), bladeStartY + L.bladeLen * 0.24, 0);
    animGroup.add(cleatLow);
    cleatGeoLow.dispose();

    const cleatGeoHigh = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, L.bladeW * 0.76, 0.006 * S, 2, 2.4), 0.08);
    const cleatHigh = markNamedPart(makeMesh('peel_back_cleat_high', cleatGeoHigh, matDarkWood));
    cleatHigh.position.set(-(L.bladeThickX * 0.5 + 0.004 * S), bladeStartY + L.bladeLen * 0.74, 0);
    animGroup.add(cleatHigh);
    cleatGeoHigh.dispose();

    // Pegs/rivets securing the back cleats and throat spine
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetMat = hasBrassTip ? matBrass : matIron;
    for (const [cIdx, cy] of [bladeStartY + L.bladeLen * 0.24, bladeStartY + L.bladeLen * 0.74].entries()) {
        for (const sz of [-1, 0, 1]) {
            const peg = makeMesh(`peel_cleat_pin_${cIdx}_${sz + 1}`, rivetGeo, rivetMat);
            peg.position.set(-(L.bladeThickX * 0.5 + 0.013 * S), cy, sz * (hBw * 0.54));
            animGroup.add(peg);
        }
    }

    // 5. Optional forged brass leading-edge shoe (brass_tip & full_forged)
    if (hasBrassTip) {
        const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hBw * 0.88, -0.022 * S],
            [hBw * 0.88, -0.022 * S],
            [hBw * 0.76, L.scoopLen + 0.008 * S],
            [-hBw * 0.76, L.scoopLen + 0.008 * S]
        ], L.bladeThickX * 0.84, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const shoeMesh = markNamedPart(makeMesh('peel_brass_tip_shoe', shoeGeo, matBrass));
        shoeMesh.position.set(0, scoopY, 0);
        animGroup.add(shoeMesh);
        shoeGeo.dispose();

        for (const sz of [-0.66, -0.22, 0.22, 0.66]) {
            for (const sx of [-1, 1]) {
                const shoeRiv = makeMesh(`peel_shoe_rivet_${sx > 0 ? 'f' : 'b'}_${Math.round((sz + 1) * 10)}`, rivetGeo, matIron);
                shoeRiv.position.set(sx * (L.bladeThickX * 0.44), scoopY + 0.008 * S, sz * hBw);
                animGroup.add(shoeRiv);
            }
        }
    }

    // 6. Optional forged cheek gussets & skinned pommel hanging loop (full_forged)
    if (hasFullForged) {
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.rShaftTop * 1.15, 0],
            [L.rShaftTop * 1.15, 0],
            [hTw * 0.62, L.throatLen * 0.88],
            [-hTw * 0.62, L.throatLen * 0.88]
        ], 0.010 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        for (const sx of [-1, 1]) {
            const gusset = markNamedPart(makeMesh(`peel_cheek_gusset_${sx > 0 ? 'f' : 'b'}`, gussetGeo, matIron));
            gusset.position.set(sx * (L.throatThickX * 0.5 + 0.001 * S), throatY0 + 0.012 * S, 0);
            animGroup.add(gusset);
            for (const sz of [-1, 1]) {
                const gRiv = makeMesh(`peel_gusset_rivet_${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'p' : 'n'}`, rivetGeo, matBrass);
                gRiv.position.set(sx * (L.throatThickX * 0.5 + 0.006 * S), throatY0 + L.throatLen * 0.62, sz * (hTw * 0.34));
                animGroup.add(gRiv);
            }
        }
        gussetGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 14);
        const pommelRing = markNamedPart(makeMesh('peel_pommel_ring', ringGeo, matBrass));
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const leatherLoop = makeSkinnedTube('peel_hanging_loop', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.012 * S],
            [0.006 * S, -0.125 * S, -0.018 * S]
        ], [0.013 * S, 0.017 * S, 0.008 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.30
        });
        for (const b of leatherLoop.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // 7. Hearth-ember throat medallion (core_pivot energy_core for night kiln glow)
    const medallionY = throatY0 + L.throatLen * 0.42;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.5), 0.14);
    const bezelMesh = markNamedPart(makeMesh('peel_hearth_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(L.throatThickX * 0.5 + 0.004 * S, medallionY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.throatThickX * 0.5 + 0.014 * S, medallionY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('peel_ember_core', emberGeo, matEmber, false));
    emberGeo.dispose();

    // 8. Branded artisan bakery crest decal on front (+X) deck & maker stamp on back (-X)
    const crestMat = makeCanvasDecal('mat_peel_bakery_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.brand;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();
        // Brick-oven arch motif
        ctx2d.fillStyle = pal.brand;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 8, w * 0.16, Math.PI, 0);
        ctx2d.lineTo(cx + w * 0.16, cy + 28);
        ctx2d.lineTo(cx - w * 0.16, cy + 28);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.wood;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 2, w * 0.08, Math.PI, 0);
        ctx2d.lineTo(cx + w * 0.08, cy + 28);
        ctx2d.lineTo(cx - w * 0.08, cy + 28);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.brand;
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FORNO', cx, cy - 52, w * 0.58);
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('EST. 1894', cx, cy + 66, w * 0.58);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });
    const crestSize = Math.min(L.bladeW * 0.56, L.bladeLen * 0.48);
    mountSurfaceDecal('peel_bakery_crest', bladeMesh, crestMat, [crestSize, crestSize], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stampMat = makeCanvasDecal('mat_peel_maker_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brand;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = pal.brand;
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KILN CRAFT', w * 0.5, h * 0.60, w - 56);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('peel_maker_stamp', bladeMesh, stampMat, [0.12 * S, 0.056 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 9. Hardware sockets & analytical collider
    const tipY = scoopY + L.scoopLen + (hasBrassTip ? 0.008 * S : 0);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_peel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}