// Asset: melee_minion_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi MOBA melee minion buckler with recessed heraldry, rear grip/straps & optional rim spikes/pennant.

export const meta = {
    id: 'melee_minion_buckler',
    name: 'Melee Minion Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_bash', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'minion', 'melee', 'fantasy', 'moba', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        faction: { type: 'select', group: 'style', default: 'order_blue', options: ['order_blue', 'chaos_red', 'iron_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.03 },
        hasSpikeBoss: { type: 'boolean', group: 'structure', default: true },
        hasBannerTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Order Minion Buckler', values: { faction: 'order_blue', accentColor: '', shieldRadius: 0.30, hasSpikeBoss: true, hasBannerTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recruit Wooden Buckler', values: { faction: 'iron_vanguard', accentColor: '', shieldRadius: 0.24, hasSpikeBoss: false, hasBannerTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Chaos Siege Buckler', values: { faction: 'chaos_red', accentColor: '', shieldRadius: 0.36, hasSpikeBoss: true, hasBannerTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Ward Buckler', values: { faction: 'order_blue', accentColor: '#00E5FF', shieldRadius: 0.31, hasSpikeBoss: true, hasBannerTassel: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Banner Guard Buckler', values: { faction: 'chaos_red', accentColor: '#FF9E2C', shieldRadius: 0.28, hasSpikeBoss: false, hasBannerTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['melee_minion_sword', 'caster_minion_staff', 'cannon_minion_mortar', 'minion_hooded_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeTaperedTube, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const faction = pick(options.faction, ['order_blue', 'chaos_red', 'iron_vanguard'], 'order_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.24, 0.36, 0.30);
    const hasSpikeBoss = options.hasSpikeBoss !== undefined ? Boolean(options.hasSpikeBoss) : true;
    const hasBannerTassel = options.hasBannerTassel !== undefined ? Boolean(options.hasBannerTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ faction, accentColor, shieldRadius, hasSpikeBoss, hasBannerTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasSpikeBoss ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        order_blue: { face: '#2F6FD6', rim: '#8C98A8', brass: '#D4A24C', darkIron: '#3A414A', wood: '#8B5E34', leather: '#5A3A22', banner: '#2458B0', glow: '#38D4FF' },
        chaos_red: { face: '#C93B4B', rim: '#6E7480', brass: '#D89B3C', darkIron: '#2F333B', wood: '#6E4726', leather: '#4B2E1E', banner: '#9E2A38', glow: '#FF7A2F' },
        iron_vanguard: { face: '#4E5D70', rim: '#9AA6B4', brass: '#C89B54', darkIron: '#343A42', wood: '#9C6B3F', leather: '#5E3E26', banner: '#3B8C5A', glow: '#F2C14E' }
    };
    const pal = PALETTES[faction] || PALETTES.order_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShieldVal = shieldRadius * S;
    const rimBandVal = 0.056 * S;
    const L = strictLayout({
        S,
        rShield: rShieldVal,
        rInner: rShieldVal - rimBandVal,
        rBoss: Math.min(0.088 * S, rShieldVal * 0.32),
        rGrip: 0.021 * S,
        gripLen: 0.148 * S,
        bodyCenterZ: 0.092 * S,
        woodThick: 0.024 * S,
        enamelThick: 0.018 * S,
        rimThick: 0.040 * S,
        backFaceZ: 0.072 * S,
        frontFaceZ: 0.110 * S,
        bossTipZ: hasSpikeBoss ? 0.212 * S : 0.168 * S
    });

    const matFaction = makeMat('mat_bkl_faction', 'primary_surface', { color: pal.face, roughness: 0.44, metalness: 0.08 });
    const matRim = makeMat('mat_bkl_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_bkl_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matDarkIron = makeMat('mat_bkl_dark_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_bkl_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_bkl_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBanner = makeMat('mat_bkl_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bkl_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.faction] || PALETTES.order_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bkl_faction) matByName.mat_bkl_faction.color.set(p.face);
        if (matByName.mat_bkl_rim) matByName.mat_bkl_rim.color.set(p.rim);
        if (matByName.mat_bkl_brass) matByName.mat_bkl_brass.color.set(p.brass);
        if (matByName.mat_bkl_dark_iron) matByName.mat_bkl_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bkl_wood) matByName.mat_bkl_wood.color.set(p.wood);
        if (matByName.mat_bkl_leather) matByName.mat_bkl_leather.color.set(p.leather);
        if (matByName.mat_bkl_banner) matByName.mat_bkl_banner.color.set(p.banner);
        if (matByName.mat_bkl_gem) {
            matByName.mat_bkl_gem.color.set(g);
            setDayEmissive(matByName.mat_bkl_gem, g, 0.32);
            setNightEmissive(matByName.mat_bkl_gem, g, 1.45);
        }
    });

    // Helper: 12-sided beveled buckler polygon with subtle heraldic shield-flare
    const makeBucklerPoly = (rad, ccw) => {
        const pts = [];
        const segs = 12;
        for (let i = 0; i < segs; i++) {
            const idx = ccw ? i : (segs - 1 - i);
            const ang = (idx / segs) * Math.PI * 2 + Math.PI / segs;
            const yMod = Math.sin(ang) < -0.45 ? 1.05 : 1.0;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad * yMod]);
        }
        return pts;
    };

    // Layer 1: Rear oak plank core (3 staggered planks for tactile back relief)
    const plankW = (L.rInner * 1.92) / 3;
    for (let i = -1; i <= 1; i++) {
        const hRatio = i === 0 ? 1.88 : 1.56;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW * 0.96, L.rInner * hRatio, L.woodThick, 0.008 * S, 2, 2.35), 0.08);
        const plank = markNamedPart(makeMesh(`buckler_wood_plank_${i + 2}`, pGeo, matWood));
        plank.position.set(i * plankW * 0.99, 0, L.bodyCenterZ - 0.010 * S + (i === 0 ? -0.002 * S : 0.001 * S));
        animGroup.add(plank);
        pGeo.dispose();
    }

    // Layer 2: Heavy forged iron outer rim with true recessed inner hole
    const outerRimPts = makeBucklerPoly(L.rShield, true);
    const innerHolePts = makeBucklerPoly(L.rInner, false);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRimPts, L.rimThick, 0.010 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [innerHolePts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('buckler_iron_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.bodyCenterZ + 0.004 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Layer 3: Recessed faction enamel front field + circular 512px heraldry decal
    const innerFieldPts = makeBucklerPoly(L.rInner + 0.014 * S, true);
    const enamelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerFieldPts, L.enamelThick, 0.006 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.10);
    const enamelField = markNamedPart(makeMesh('buckler_enamel_field', enamelGeo, matFaction));
    enamelField.position.set(0, 0, L.bodyCenterZ + 0.006 * S);
    animGroup.add(enamelField);
    enamelGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_bkl_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.brass;
        for (let k = 0; k < 4; k++) {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(k * Math.PI * 0.5);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.41);
            ctx2d.lineTo(w * 0.065, -w * 0.25);
            ctx2d.lineTo(-w * 0.065, -w * 0.25);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('buckler_heraldry_decal', enamelField, heraldryMat, [L.rInner * 1.72, L.rInner * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Cardinal brass rim bumper clasps (4x) + 8 oversized domed rivets
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.066 * S, L.rimThick + 0.016 * S, 0.012 * S, 2, 2.45), 0.14);
    const cardinalDirs = [
        { tag: 'top', ang: Math.PI * 0.5, radScale: 1.0 },
        { tag: 'bot', ang: -Math.PI * 0.5, radScale: 1.03 },
        { tag: 'l', ang: 0, radScale: 1.0 },
        { tag: 'r', ang: Math.PI, radScale: 1.0 }
    ];
    for (const c of cardinalDirs) {
        const clasp = markNamedPart(makeMesh(`buckler_rim_clasp_${c.tag}`, claspGeo, matBrass));
        const rMid = (L.rShield + L.rInner) * 0.5 * c.radScale;
        clasp.position.set(Math.cos(c.ang) * rMid, Math.sin(c.ang) * rMid, L.bodyCenterZ + 0.005 * S);
        clasp.rotation.z = c.ang;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rRiv = (L.rShield + L.rInner) * 0.50;
        const rivF = makeMesh(`buckler_rivet_f_${i + 1}`, rivetGeo, matBrass);
        rivF.position.set(Math.cos(ang) * rRiv, Math.sin(ang) * rRiv, L.bodyCenterZ + L.rimThick * 0.5 + 0.006 * S);
        animGroup.add(rivF);
    }

    // Hero Asymmetry: Welded dark-iron battle repair patch on upper-right rim
    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, L.rimThick + 0.022 * S, 0.008 * S, 2, 2.4), 0.14);
    const patchMesh = markNamedPart(makeMesh('buckler_repair_patch', patchGeo, matDarkIron));
    const patchAng = Math.PI * 0.72;
    const rPatch = (L.rShield + L.rInner) * 0.50;
    patchMesh.position.set(Math.cos(patchAng) * rPatch, Math.sin(patchAng) * rPatch, L.bodyCenterZ + 0.006 * S);
    patchMesh.rotation.z = patchAng - Math.PI * 0.5;
    animGroup.add(patchMesh);
    patchGeo.dispose();

    for (const sx of [-0.020 * S, 0.020 * S]) {
        const pRiv = makeMesh(`buckler_patch_rivet_${sx > 0 ? 'a' : 'b'}`, rivetGeo, matRim);
        const cosP = Math.cos(patchAng - Math.PI * 0.5);
        const sinP = Math.sin(patchAng - Math.PI * 0.5);
        pRiv.position.set(
            patchMesh.position.x + sx * cosP,
            patchMesh.position.y + sx * sinP,
            L.bodyCenterZ + L.rimThick * 0.5 + 0.017 * S
        );
        animGroup.add(pRiv);
    }
    rivetGeo.dispose();

    // Layer 4: Center Umbo Boss Collar + core_pivot Energy Rune Gem + Optional Bash Spikes
    const bossCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.18, 0],
        [L.rBoss * 1.12, 0.016 * S],
        [L.rBoss * 0.88, 0.036 * S],
        [L.rBoss * 0.62, 0.046 * S],
        [0, 0.046 * S]
    ], 16), 0.14);
    const bossCollar = markNamedPart(makeMesh('buckler_boss_collar', bossCollarGeo, matDarkIron));
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, 0, L.bodyCenterZ + 0.008 * S);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.72, 0],
        [L.rBoss * 0.66, 0.018 * S],
        [L.rBoss * 0.50, 0.024 * S],
        [0, 0.024 * S]
    ], 12), 0.14);
    const bezelRing = markNamedPart(makeMesh('buckler_boss_bezel', bezelRingGeo, matBrass));
    bezelRing.rotation.x = Math.PI * 0.5;
    bezelRing.position.set(0, 0, L.bodyCenterZ + 0.044 * S);
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bodyCenterZ + 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.44, 0)), 0.12);
    corePivot.add(makeMesh('buckler_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasSpikeBoss) {
        // 4 forged radial claw-prongs framing the central rune crystal
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0], [0.014 * S, 0], [0.008 * S, 0.056 * S], [0, 0.088 * S], [-0.008 * S, 0.056 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            const prong = makeMesh(`buckler_boss_prong_${k + 1}`, prongGeo, matRim);
            prong.position.set(Math.cos(ang) * L.rBoss * 0.72, Math.sin(ang) * L.rBoss * 0.72, L.bodyCenterZ + 0.044 * S);
            prong.rotation.z = ang;
            prong.rotation.x = Math.PI * 0.42;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        // 4 chunky perimeter bash spikes at diagonal rim corners
        const rimSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.018 * S, 0.020 * S], [0.007 * S, 0.064 * S], [0, 0.078 * S]
        ], 6)), 0.16);
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            const spike = markNamedPart(makeMesh(`buckler_rim_spike_${k + 1}`, rimSpikeGeo, matRim));
            spike.position.set(Math.cos(ang) * (L.rShield - 0.010 * S), Math.sin(ang) * (L.rShield - 0.010 * S), L.bodyCenterZ + 0.004 * S);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);
        }
        rimSpikeGeo.dispose();
    } else {
        // Smooth domed guard cap rings around the central medallion
        const domeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBoss * 0.96, 0], [L.rBoss * 0.92, 0.012 * S], [L.rBoss * 0.74, 0.018 * S], [0, 0.018 * S]
        ], 14), 0.12);
        const domeRim = makeMesh('buckler_medallion_ring', domeRimGeo, matRim);
        domeRim.rotation.x = Math.PI * 0.5;
        domeRim.position.set(0, 0, L.bodyCenterZ + 0.028 * S);
        animGroup.add(domeRim);
        domeRimGeo.dispose();
    }

    // Layer 5: Rich Rear Ergonomic Assembly (-Z back face: cross-braces, leather pad, grip @ [0,0,0], forearm strap)
    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.rInner * 1.88, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
    const braceV = markNamedPart(makeMesh('buckler_rear_brace_v', braceVGeo, matDarkIron));
    braceV.position.set(0, 0, L.backFaceZ);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rInner * 1.82, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
    const braceH = markNamedPart(makeMesh('buckler_rear_brace_h', braceHGeo, matDarkIron));
    braceH.position.set(0, 0, L.backFaceZ + 0.008 * S);
    animGroup.add(braceH);
    braceHGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.132 * S, 0.022 * S, 0.010 * S, 2, 2.35), 0.06);
    const knucklePad = markNamedPart(makeMesh('buckler_knuckle_pad', padGeo, matLeather));
    knucklePad.position.set(0, 0, L.backFaceZ - 0.012 * S);
    animGroup.add(knucklePad);
    padGeo.dispose();

    // Sculpted vertical leather-wrapped grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S * 0.85, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'buckler_grip_bar'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Twin forged steel U-brackets bridging grip ends solidly into rear vertical iron brace
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4), 0.12);
    for (const [idx, yEnd] of [gripRes.topY - 0.006 * S, gripRes.pommelBottomY + 0.006 * S].entries()) {
        const tag = idx === 0 ? 'top' : 'bot';
        const anchorY = yEnd + (idx === 0 ? 0.024 * S : -0.024 * S);
        makeStrutBetween(`buckler_grip_bracket_${tag}`, [0, yEnd, 0], [0, anchorY, L.backFaceZ + 0.004 * S], [0.013 * S, 0.015 * S], matDarkIron, {
            embed: 0.014 * S, radialSeg: 8, parent: animGroup
        });
        const flange = makeMesh(`buckler_grip_flange_${tag}`, flangeGeo, matBrass);
        flange.position.set(0, anchorY, L.backFaceZ - 0.004 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Rear horizontal forearm leather strap + brass cinch buckle
    const strapSpanX = L.rInner * 0.72;
    const strapGeo = makeTaperedTube([
        [-strapSpanX, 0.012 * S, L.backFaceZ + 0.006 * S],
        [-strapSpanX * 0.62, 0.012 * S, L.backFaceZ - 0.048 * S],
        [0, 0.012 * S, L.backFaceZ - 0.058 * S],
        [strapSpanX * 0.62, 0.012 * S, L.backFaceZ - 0.048 * S],
        [strapSpanX, 0.012 * S, L.backFaceZ + 0.006 * S]
    ], 0.020 * S, 14, 6, { profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0] });
    const armStrap = markNamedPart(makeMesh('buckler_forearm_strap', strapGeo, matLeather));
    animGroup.add(armStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.14);
    const buckle = markNamedPart(makeMesh('buckler_strap_buckle', buckleGeo, matBrass));
    buckle.position.set(-strapSpanX * 0.56, 0.012 * S, L.backFaceZ - 0.050 * S);
    buckle.rotation.y = -0.35;
    animGroup.add(buckle);
    buckleGeo.dispose();

    // Optional Skinned Faction Banner Tassel hanging from bottom rim ring
    if (hasBannerTassel && roleProfile.enableTasselOrPlume !== false) {
        const ringY = -L.rShield * 1.03 - 0.010 * S;
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
        const botRing = makeMesh('buckler_banner_ring', ringGeo, matBrass);
        botRing.position.set(0, ringY, L.bodyCenterZ + 0.004 * S);
        animGroup.add(botRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.012 * S, L.bodyCenterZ + 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('buckler_faction_pennant', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.006 * S],
            [0.010 * S, -0.142 * S, 0.012 * S]
        ], [0.034 * S, 0.042 * S, 0.014 * S], matBanner, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.16, normalHint: [0, 0, 1]
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const tipBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0.006 * S], [0.010 * S, 0.018 * S], [0, 0.026 * S]
        ], 8), 0.12);
        const tipBead = makeMesh('buckler_pennant_weight', tipBeadGeo, matBrass);
        tipBead.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1] - 0.022 * S, tassel.tipLocalPos[2]);
        tassel.tipBone.add(tipBead);
        tipBeadGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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