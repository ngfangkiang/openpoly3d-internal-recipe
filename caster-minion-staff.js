// Asset: caster_minion_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: mage_chibi arcane_staff | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Anatomy: dark iron core -> tapered wood shaft -> sculpted crescent crown -> spiral leather grip -> volumetric core + counter-rotating rings + skinned tassel

export const meta = {
    id: 'caster_minion_staff',
    name: 'Caster Minion Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'caster', 'minion', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        faction: { type: 'select', group: 'style', default: 'azure_order', options: ['azure_order', 'crimson_chaos', 'eldritch_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.44, max: 1.92, step: 0.08 },
        crownSpan: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Order Staff', values: { faction: 'azure_order', accentColor: '', staffLength: 1.68, crownSpan: 0.34, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Rod', values: { faction: 'azure_order', accentColor: '', staffLength: 1.44, crownSpan: 0.26, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Crimson Arch-Staff', values: { faction: 'crimson_chaos', accentColor: '', staffLength: 1.92, crownSpan: 0.44, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Night Conduit', values: { faction: 'eldritch_void', accentColor: '#00E5FF', staffLength: 1.72, crownSpan: 0.36, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Battle Caster Pike', values: { faction: 'crimson_chaos', accentColor: '#FF9E2C', staffLength: 1.56, crownSpan: 0.40, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['caster_minion_hood', 'arcane_spellbook_tome', 'mana_potion_flask', 'arcane_bolt_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const faction = pick(options.faction, ['azure_order', 'crimson_chaos', 'eldritch_void'], 'azure_order');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.44, 1.92, 1.68);
    const crownSpan = clamp(options.crownSpan, 0.26, 0.44, 0.34);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ faction, accentColor, staffLength, crownSpan, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: faction === 'eldritch_void' ? 'epic' : 'rare',
        hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        azure_order: { wood: '#7E5434', iron: '#363E4A', brass: '#D4A24C', grip: '#4A3222', cloth: '#2F6FD6', glow: '#00E5FF' },
        crimson_chaos: { wood: '#5E3A28', iron: '#3A3238', brass: '#D69B42', grip: '#422624', cloth: '#C93B4B', glow: '#FF5B3B' },
        eldritch_void: { wood: '#463A52', iron: '#2A2736', brass: '#B8A0D4', grip: '#2E2438', cloth: '#6D3FC9', glow: '#C45BFF' }
    };
    const pal = PALETTES[faction] || PALETTES.azure_order;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const lowerLen = totalLen * 0.38;
    const upperShaftLen = totalLen * 0.30;
    const crownH = Math.max(totalLen * 0.32, crownSpan * S * 1.18);
    const L = strictLayout({
        S,
        totalLen,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        rShaft: 0.024 * S,
        rButt: 0.044 * S,
        rCollar: 0.056 * S,
        buttY: -lowerLen,
        neckY: upperShaftLen,
        collarY: upperShaftLen + 0.048 * S,
        crownSpanW: crownSpan * S,
        crownH,
        crownThickX: 0.056 * S,
        coreY: upperShaftLen + 0.048 * S + crownH * 0.52,
        rCore: Math.min(0.068 * S, crownSpan * S * 0.22),
        rOuterRing: Math.min(0.118 * S, crownSpan * S * 0.36),
        rInnerRing: Math.min(0.088 * S, crownSpan * S * 0.27),
        tipY: upperShaftLen + 0.048 * S + crownH * 1.04
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.faction] || PALETTES.azure_order;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(g);
            setDayEmissive(matByName.mat_staff_crystal, g, 0.42);
            setNightEmissive(matByName.mat_staff_crystal, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.34 : 0.18;
            setDayEmissive(matByName.mat_staff_halo, g, 0.30);
            setNightEmissive(matByName.mat_staff_halo, g, 1.15);
        }
    });

    // 1. Central ergonomic grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower tapered wood shaft + flared brass ferrule + faceted iron butt counterweight
    const lowTopY = gripRes.pommelBottomY + 0.022 * S;
    const lowBotY = L.buttY + 0.095 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, lowBotY],
        [L.rShaft * 0.92, lowBotY],
        [L.rShaft * 1.12, lowBotY + (lowTopY - lowBotY) * 0.25],
        [L.rShaft * 0.96, lowBotY + (lowTopY - lowBotY) * 0.62],
        [L.rShaft * 1.08, lowTopY],
        [0, lowTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY],
        [0.014 * S, L.buttY + 0.028 * S],
        [L.rButt * 0.88, L.buttY + 0.068 * S],
        [L.rButt, L.buttY + 0.098 * S],
        [L.rShaft * 1.32, L.buttY + 0.128 * S],
        [0, L.buttY + 0.132 * S]
    ], 10));
    animGroup.add(markNamedPart(makeMesh('staff_butt_cap', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttBandGeo = makeLatheProfile([
        [0, L.buttY + 0.092 * S],
        [L.rButt * 1.08, L.buttY + 0.094 * S],
        [L.rButt * 1.12, L.buttY + 0.108 * S],
        [L.rButt * 1.04, L.buttY + 0.122 * S],
        [0, L.buttY + 0.124 * S]
    ], 12);
    animGroup.add(makeMesh('staff_butt_ferrule', buttBandGeo, matBrass));
    buttBandGeo.dispose();

    // 3. Upper tapered shaft + spiral leather wrap + stepped brass binding rings
    const upBotY = gripRes.topY - 0.020 * S;
    const upTopY = L.neckY + 0.025 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, upBotY],
        [L.rShaft * 1.05, upBotY],
        [L.rShaft * 1.14, upBotY + (upTopY - upBotY) * 0.35],
        [L.rShaft * 1.28, upBotY + (upTopY - upBotY) * 0.72],
        [L.rShaft * 1.62, upTopY],
        [0, upTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const wrapY0 = upBotY + (upTopY - upBotY) * 0.18;
    const wrapY1 = upBotY + (upTopY - upBotY) * 0.66;
    const wrapGeo = wrapRibbonOnSurface((y) => {
        const t = clamp((y - upBotY) / Math.max(0.01, upTopY - upBotY), 0, 1, 0);
        return L.rShaft * (1.06 + 0.28 * t);
    }, wrapY0, wrapY1, { turns: 3.5, samples: 40, thickness: 0.008 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap' });
    animGroup.add(makeMesh('staff_upper_wrap', wrapGeo, matCloth));
    wrapGeo.dispose();

    for (const [idx, ry] of [lowBotY + 0.08 * S, wrapY0 - 0.008 * S, wrapY1 + 0.010 * S].entries()) {
        const bandGeo = new THREE.TorusGeometry(L.rShaft * (idx === 2 ? 1.34 : 1.16), 0.009 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`staff_binding_ring_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, ry, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 4. Sculpted chalice collar + medallion bezel + circular arcane decal (front & back)
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckY - 0.018 * S],
        [L.rShaft * 1.55, L.neckY - 0.014 * S],
        [L.rCollar * 0.92, L.neckY + 0.022 * S],
        [L.rCollar * 1.18, L.collarY + 0.014 * S],
        [L.rCollar * 0.88, L.collarY + 0.044 * S],
        [0, L.collarY + 0.048 * S]
    ], 14));
    const chaliceMesh = markNamedPart(makeMesh('staff_chalice_collar', chaliceGeo, matIron));
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const collarRimGeo = makeLatheProfile([
        [0, L.collarY - 0.004 * S],
        [L.rCollar * 1.24, L.collarY],
        [L.rCollar * 1.28, L.collarY + 0.016 * S],
        [L.rCollar * 1.12, L.collarY + 0.028 * S],
        [0, L.collarY + 0.030 * S]
    ], 14);
    animGroup.add(makeMesh('staff_collar_rim', collarRimGeo, matBrass));
    collarRimGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.36, 0.092 * S, 0.092 * S, 0.016 * S, 2, 2.5));
    const bezelMesh = markNamedPart(makeMesh('staff_collar_medallion', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.collarY + 0.004 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const glyphMat = makeCanvasDecal('mat_staff_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.9 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });
    mountSurfaceDecal('staff_glyph_l', bezelMesh, glyphMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_glyph_r', bezelMesh, glyphMat, [0.072 * S, 0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Bold Asymmetric Arcane Crescent Crown (front +Z grand horn + rear -Z counter-prong + side fins)
    const cw = L.crownSpanW * 0.5;
    const ch = L.crownH;
    const baseY = L.collarY + 0.022 * S;

    const grandHornPts = [
        [-0.015 * S, 0],
        [cw * 0.55, ch * 0.06],
        [cw * 0.98, ch * 0.34],
        [cw * 1.04, ch * 0.66],
        [cw * 0.62, ch * 0.96],
        [cw * 0.10, ch * 1.04],
        [cw * 0.42, ch * 0.84],
        [cw * 0.72, ch * 0.56],
        [cw * 0.64, ch * 0.30],
        [cw * 0.22, ch * 0.14],
        [-0.020 * S, ch * 0.09]
    ];
    const grandHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(grandHornPts, L.crownThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);
    const grandHorn = markNamedPart(makeMesh('staff_crown_crescent_front', grandHornGeo, matBrass));
    grandHorn.position.set(0, baseY, 0);
    animGroup.add(grandHorn);
    grandHornGeo.dispose();

    const counterHornPts = [
        [0.015 * S, 0],
        [-cw * 0.48, ch * 0.05],
        [-cw * 0.88, ch * 0.28],
        [-cw * 0.94, ch * 0.56],
        [-cw * 0.62, ch * 0.78],
        [-cw * 0.46, ch * 0.64],
        [-cw * 0.62, ch * 0.46],
        [-cw * 0.56, ch * 0.24],
        [-cw * 0.18, ch * 0.12],
        [0.018 * S, ch * 0.08]
    ];
    const counterHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(counterHornPts, L.crownThickX * 0.90, 0.011 * S, {
        axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
    }), 0.14);
    const counterHorn = markNamedPart(makeMesh('staff_crown_prong_rear', counterHornGeo, matIron));
    counterHorn.position.set(0, baseY, 0);
    animGroup.add(counterHorn);
    counterHornGeo.dispose();

    // Inner dark iron spine inlays & side lantern fins for rich 360-degree silhouette
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.026 * S, 0.014 * S], [0.044 * S, 0.085 * S], [0.008 * S, 0.135 * S], [-0.028 * S, 0.072 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`staff_crown_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
        fin.position.set(sx * (L.rCollar * 0.82), baseY + 0.018 * S, 0);
        fin.rotation.z = -sx * 0.28;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const rivetCoords = [
        [L.crownThickX * 0.48, baseY + ch * 0.34, cw * 0.80],
        [-L.crownThickX * 0.48, baseY + ch * 0.34, cw * 0.80],
        [L.crownThickX * 0.44, baseY + ch * 0.28, -cw * 0.70],
        [-L.crownThickX * 0.44, baseY + ch * 0.28, -cw * 0.70]
    ];
    for (const [i, rc] of rivetCoords.entries()) {
        const riv = makeMesh(`staff_crown_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(rc[0], rc[1], rc[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Floating Arcane Energy Core (core_pivot + Volumetric Shell Pair)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.4 }
    }));
    const rawGem = new THREE.OctahedronGeometry(L.rCore, 0);
    rawGem.scale(0.86, 1.42, 0.86);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGem), 0.18);
    const corePair = makeVolumetricShellPair('staff_core_crystal', gemGeo, matCrystal, matHalo, { coreScale: 0.82 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    gemGeo.dispose();

    // 7. Structure Knob: Counter-Rotating Arcane Rings (ring_1_pivot / ring_2_pivot)
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.24] });
        const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.0085 * S, 8, 24);
        outerTorusGeo.rotateX(Math.PI * 0.5);
        const outerRing = makeMesh('staff_orbit_ring_outer', outerTorusGeo, matBrass, false);
        outerRing.userData.allowFloat = true;
        ring1Off.add(outerRing);
        outerTorusGeo.dispose();

        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const stud = makeMesh(`staff_ring_stud_${i + 1}`, studGeo, matBrass, false);
            stud.position.set(Math.cos(ang) * L.rOuterRing, 0, Math.sin(ang) * L.rOuterRing);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }
        studGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -34, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.44, 0, -0.30] });
        const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.0065 * S, 8, 20);
        innerTorusGeo.rotateX(Math.PI * 0.5);
        const innerRing = makeMesh('staff_orbit_ring_inner', innerTorusGeo, matCrystal, false);
        innerRing.userData.allowFloat = true;
        ring2Off.add(innerRing);
        innerTorusGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (const sz of [-1, 1]) {
            const mote = makeMesh(`staff_ring_mote_${sz > 0 ? 'f' : 'b'}`, moteGeo, matCrystal, false);
            mote.position.set(0, 0, sz * L.rInnerRing);
            mote.userData.allowFloat = true;
            ring2Off.add(mote);
        }
        moteGeo.dispose();
    }

    // 8. Asymmetric Collar Brass Ring + Skinned Arcane Ribbon Tassel (<= 0.16m)
    const tasselRingY = L.neckY - 0.006 * S;
    const tasselRingZ = -(L.rCollar * 0.78);
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    ringGeo.rotateY(Math.PI * 0.5);
    const collarRing = makeMesh('staff_tassel_ring', ringGeo, matBrass);
    collarRing.position.set(0, tasselRingY, tasselRingZ);
    animGroup.add(collarRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselRingY - 0.012 * S, tasselRingZ - 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tasselLen = Math.min(0.145 * S, 0.155);
    const tassel = makeSkinnedTube('staff_arcane_tassel', [
        [0, 0, 0],
        [0.006 * S, -tasselLen * 0.48, -0.014 * S],
        [0.012 * S, -tasselLen, -0.024 * S]
    ], [0.016 * S, 0.026 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.22 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}