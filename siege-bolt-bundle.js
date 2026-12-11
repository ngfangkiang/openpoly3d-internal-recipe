// Asset: siege_bolt_bundle | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Heavy Siege Ballista Bolt Bundle: Forged Warheads, Twin Iron Clamping Harness, Oak Shafts & Canted Fins
// Rig: projectile_flight (spin_pivot + optional core_pivot) | Sockets: nose_hit, tail_trail | Pivot: center (locked)

export const meta = {
    id: 'siege_bolt_bundle',
    name: 'Siege Bolt Bundle',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'siege', 'bolt', 'bundle', 'ballista', 'dwarf', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_forged', options: ['iron_forged', 'royal_brass', 'ember_obsidian'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'broadhead', options: ['broadhead', 'bodkin_piercer', 'ember_siege'] },
        boltCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        boltLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.74, max: 1.02, step: 0.04 },
        hasRuneBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.08, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Siege Bundle', values: { colorway: 'iron_forged', warheadStyle: 'broadhead', boltCount: 5, boltLength: 0.90, hasRuneBand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tri-Bolt Bodkin Pack', values: { colorway: 'iron_forged', warheadStyle: 'bodkin_piercer', boltCount: 3, boltLength: 0.74, hasRuneBand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Heavy Quiver', values: { colorway: 'royal_brass', warheadStyle: 'broadhead', boltCount: 7, boltLength: 1.02, hasRuneBand: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Ember-Forged Volley', values: { colorway: 'ember_obsidian', warheadStyle: 'ember_siege', boltCount: 5, boltLength: 0.94, hasRuneBand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armorbane Hex Bundle', values: { colorway: 'royal_brass', warheadStyle: 'bodkin_piercer', boltCount: 7, boltLength: 0.84, hasRuneBand: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['heavy_siege_ballista', 'iron_barbed_quarrel', 'battering_ram_wagon', 'fortress_ammo_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_forged', 'royal_brass', 'ember_obsidian'], 'iron_forged');
    const warheadStyle = pick(options.warheadStyle, ['broadhead', 'bodkin_piercer', 'ember_siege'], 'broadhead');
    const rawCount = clampInt(options.boltCount, 3, 7, 5);
    const boltCount = rawCount <= 3 ? 3 : rawCount >= 7 ? 7 : 5;
    const boltLength = clamp(options.boltLength, 0.74, 1.02, 0.90);
    const hasRuneBand = options.hasRuneBand !== undefined ? Boolean(options.hasRuneBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.08, 1.0);

    setAppliedOptions({ colorway, warheadStyle, boltCount, boltLength, hasRuneBand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'dwarf_veteran', rarity: colorway === 'royal_brass' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        iron_forged: { head: '#B8C4D0', brass: '#D4A24C', iron: '#3A414A', shaft: '#7A502C', leather: '#5A3A22', vane: '#C93B4B', glow: '#FF8A2B' },
        royal_brass: { head: '#D6E0EA', brass: '#E3B44E', iron: '#434C59', shaft: '#6B4223', leather: '#4B2E1B', vane: '#2F6FD6', glow: '#00E5FF' },
        ember_obsidian: { head: '#525964', brass: '#C68A3E', iron: '#2A2F38', shaft: '#4F3420', leather: '#3A2418', vane: '#8C2D38', glow: '#FF5A1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_forged;

    const rShaft = 0.0165 * S;
    const rRing = boltCount === 3 ? rShaft * 1.38 : rShaft * 2.28;
    const rBundle = rRing + rShaft;
    const len = boltLength * S;
    const halfL = len * 0.5;
    const headLen = (warheadStyle === 'bodkin_piercer' ? 0.205 : 0.175) * S;
    const shaftStartZ = -halfL + 0.036 * S;
    const shaftEndZ = halfL - headLen - 0.032 * S;
    const centerLeadZ = 0.032 * S;

    const L = strictLayout({
        S, len, halfL, rShaft, rRing, rBundle,
        headLen, collarLen: 0.058 * S, vaneLen: 0.145 * S,
        shaftStartZ, shaftEndZ, centerLeadZ,
        harnessRearZ: -0.14 * S, harnessFwdZ: 0.13 * S,
        rCollar: rBundle + 0.014 * S,
        tipMaxZ: shaftEndZ + centerLeadZ + headLen,
        tailMinZ: shaftStartZ - 0.024 * S
    });

    const matHead = makeMat('mat_siege_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matShaft = makeMat('mat_siege_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_siege_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.04,
        microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_siege_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.66, metalness: 0.04,
        microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_siege_ember', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matStencil = makeCanvasDecal('mat_siege_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.5);
        ctx2d.lineTo(w * 0.28, h * 0.28);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.lineTo(w * 0.28, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HVY-IX', w * 0.44, h * 0.52, w * 0.46);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_forged;
        if (matByName.mat_siege_head) matByName.mat_siege_head.color.set(p.head);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_shaft) matByName.mat_siege_shaft.color.set(p.shaft);
        if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
        if (matByName.mat_siege_vane) matByName.mat_siege_vane.color.set(p.vane);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(p.glow);
            setDayEmissive(matByName.mat_siege_ember, p.glow, 0.35);
            setNightEmissive(matByName.mat_siege_ember, p.glow, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Build bolt slot positions: tight hexagonal / quad / tri packing with center lead
    const boltSlots = [];
    if (boltCount === 3) {
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            boltSlots.push({ x: Math.cos(ang) * L.rRing, y: Math.sin(ang) * L.rRing, zShift: (i === 0 ? 0.018 : -0.008) * S, ang, isCenter: false });
        }
    } else {
        boltSlots.push({ x: 0, y: 0, zShift: L.centerLeadZ, ang: 0, isCenter: true });
        const outerN = boltCount - 1;
        for (let i = 0; i < outerN; i++) {
            const ang = (i / outerN) * Math.PI * 2 + (outerN === 4 ? Math.PI * 0.25 : 0);
            const jitterZ = (rand() - 0.5) * 0.014 * S;
            boltSlots.push({ x: Math.cos(ang) * L.rRing, y: Math.sin(ang) * L.rRing, zShift: jitterZ, ang, isCenter: false });
        }
    }

    // Shared bolt sub-geometries (disposed after assembly)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftStartZ],
        [L.rShaft * 0.88, L.shaftStartZ],
        [L.rShaft * 0.96, L.shaftStartZ + 0.08 * S],
        [L.rShaft, 0],
        [L.rShaft * 1.06, L.shaftEndZ],
        [0, L.shaftEndZ]
    ], 10);
    shaftGeo.rotateX(Math.PI * 0.5);

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.96, 0],
        [L.rShaft * 1.48, 0.012 * S],
        [L.rShaft * 1.56, L.collarLen * 0.58],
        [L.rShaft * 1.24, L.collarLen],
        [0, L.collarLen]
    ], 10));
    ferruleGeo.rotateX(Math.PI * 0.5);

    const bladeWBase = (warheadStyle === 'bodkin_piercer' ? 0.036 : 0.044) * S;
    const bladeWShoulder = (warheadStyle === 'bodkin_piercer' ? 0.042 : 0.056) * S;
    const bladeThick = (warheadStyle === 'bodkin_piercer' ? 0.034 : 0.022) * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, bladeWBase, bladeWShoulder, bladeThick, warheadStyle === 'bodkin_piercer' ? 0.26 : 0.40), 0.16);
    bladeGeo.rotateX(Math.PI * 0.5);

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S], [0.036 * S, -0.026 * S], [0.026 * S, 0.024 * S], [0, 0.062 * S]
    ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));

    const bodkinCheekGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.058 * S, 0.003 * S, 1, 2.5);
    const emberCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));

    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.86, 0], [L.vaneLen, 0.024 * S],
        [L.vaneLen * 0.58, 0.033 * S], [L.vaneLen * 0.44, 0.020 * S],
        [L.vaneLen * 0.26, 0.028 * S], [0.014 * S, 0.011 * S]
    ], 0.005 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));

    const nockGeo = makeRecessedPanel(L.rShaft * 1.95, L.rShaft * 1.95, 0.030 * S, 0.004 * S, 0.016 * S, 0.0025 * S);

    boltSlots.forEach((slot, idx) => {
        const bNum = idx + 1;
        const bx = slot.x;
        const by = slot.y;
        const bz = slot.zShift;

        const shaft = makeMesh(`siege_bolt_shaft_${bNum}`, shaftGeo, matShaft);
        shaft.position.set(bx, by, bz);
        if (idx === 0) markNamedPart(shaft);
        spinPivot.add(shaft);

        const ferrule = makeMesh(`siege_bolt_ferrule_${bNum}`, ferruleGeo, matBrass);
        ferrule.position.set(bx, by, bz + L.shaftEndZ - L.collarLen * 0.52);
        if (idx === 0) markNamedPart(ferrule);
        spinPivot.add(ferrule);

        const blade = makeMesh(`siege_bolt_warhead_${bNum}`, bladeGeo, matHead);
        blade.position.set(bx, by, bz + L.shaftEndZ);
        blade.rotation.z = slot.isCenter ? 0 : slot.ang + Math.PI * 0.5;
        if (idx === 0) markNamedPart(blade);
        spinPivot.add(blade);

        if (warheadStyle === 'broadhead') {
            for (const sgn of [-1, 1]) {
                const barb = makeMesh(`siege_bolt_barb_${bNum}_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matHead);
                barb.rotation.order = 'ZYX';
                barb.rotation.set(Math.PI * 0.5, 0, (slot.isCenter ? 0 : slot.ang + Math.PI * 0.5) + (sgn > 0 ? 0 : Math.PI));
                barb.position.set(bx, by, bz + L.shaftEndZ + 0.042 * S);
                spinPivot.add(barb);
            }
        } else if (warheadStyle === 'bodkin_piercer') {
            const cheek = makeMesh(`siege_bolt_cheek_${bNum}`, bodkinCheekGeo, matIron);
            cheek.position.set(bx, by, bz + L.shaftEndZ + 0.022 * S);
            cheek.rotation.z = slot.ang + Math.PI * 0.25;
            spinPivot.add(cheek);
        } else {
            const emberTip = makeMesh(`siege_bolt_ember_${bNum}`, emberCoreGeo, matGlow, false);
            emberTip.position.set(bx, by, bz + L.shaftEndZ + 0.026 * S);
            emberTip.scale.set(0.95, 0.95, 1.85);
            spinPivot.add(emberTip);
        }

        const vaneCount = 3;
        for (let vi = 0; vi < vaneCount; vi++) {
            const vAng = slot.ang + (vi / vaneCount) * Math.PI * 2;
            const vaneMat = vi === 0 ? matVane : matBrass;
            const vane = makeMesh(`siege_bolt_vane_${bNum}_${vi + 1}`, vaneGeo, vaneMat);
            vane.rotation.order = 'ZYX';
            vane.rotation.set(0.075, 0, vAng);
            vane.position.set(bx + Math.cos(vAng) * L.rShaft * 0.82, by + Math.sin(vAng) * L.rShaft * 0.82, bz + L.shaftStartZ + 0.016 * S);
            if (idx === 0 && vi === 0) markNamedPart(vane);
            spinPivot.add(vane);
        }

        const nock = makeMesh(`siege_bolt_nock_${bNum}`, nockGeo, matIron);
        nock.rotation.y = Math.PI;
        nock.position.set(bx, by, bz + L.shaftStartZ - 0.010 * S);
        if (idx === 0) markNamedPart(nock);
        spinPivot.add(nock);
    });

    shaftGeo.dispose();
    ferruleGeo.dispose();
    bladeGeo.dispose();
    barbGeo.dispose();
    bodkinCheekGeo.dispose();
    emberCoreGeo.dispose();
    vaneGeo.dispose();
    nockGeo.dispose();

    // Stage 2 & 3: Twin Heavy Iron Clamping Collars + Leather Cinch Straps + Buckles + Carry Handle
    const clampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBundle * 0.86, 0],
        [L.rCollar, 0.006 * S],
        [L.rCollar + 0.005 * S, 0.026 * S],
        [L.rCollar + 0.005 * S, 0.056 * S],
        [L.rCollar, 0.076 * S],
        [L.rBundle * 0.86, 0.082 * S],
        [0, 0.082 * S]
    ], 18));
    clampCollarGeo.rotateX(Math.PI * 0.5);

    const strapLoopPts = [];
    for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        const r = L.rCollar + 0.0065 * S;
        strapLoopPts.push([Math.cos(a) * r, Math.sin(a) * r, 0]);
    }
    const strapLoopGeo = makeTaperedTube(strapLoopPts, 0.011 * S, 20, 6, { profile: 'strap', closed: true });
    const buckleGeo = makeRecessedPanel(0.036 * S, 0.018 * S, 0.044 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
    const rivetGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0065 * S, 0.008 * S, 6);

    const harnessZs = [L.harnessRearZ, L.harnessFwdZ];
    harnessZs.forEach((hz, hi) => {
        const tag = hi === 0 ? 'rear' : 'fwd';
        const collar = markNamedPart(makeMesh(`siege_harness_collar_${tag}`, clampCollarGeo, matIron));
        collar.position.set(0, 0, hz - 0.041 * S);
        spinPivot.add(collar);

        const strap = markNamedPart(makeMesh(`siege_cinch_strap_${tag}`, strapLoopGeo, matLeather));
        strap.position.set(0, 0, hz);
        spinPivot.add(strap);

        const buckle = markNamedPart(makeMesh(`siege_strap_buckle_${tag}`, buckleGeo, matBrass));
        buckle.position.set(0, L.rCollar + 0.008 * S, hz);
        spinPivot.add(buckle);

        for (let ri = 0; ri < 6; ri++) {
            const ra = (ri / 6) * Math.PI * 2 + Math.PI / 6;
            const rivet = makeMesh(`siege_collar_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ra) * (L.rCollar + 0.004 * S), Math.sin(ra) * (L.rCollar + 0.004 * S), hz + (hi === 0 ? -0.022 : 0.022) * S);
            rivet.rotation.z = ra - Math.PI * 0.5;
            spinPivot.add(rivet);
        }
    });
    clampCollarGeo.dispose();
    strapLoopGeo.dispose();
    buckleGeo.dispose();
    rivetGeo.dispose();

    // Diagonal leather cross-lashing between rear and forward harness collars
    const lashPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const a = t * Math.PI * 4;
        const r = L.rBundle + 0.005 * S;
        lashPts.push([Math.cos(a) * r, Math.sin(a) * r, L.harnessRearZ + t * (L.harnessFwdZ - L.harnessRearZ)]);
    }
    const lashGeo = makeTaperedTube(lashPts, 0.007 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('siege_bundle_cross_lash', lashGeo, matLeather)));
    lashGeo.dispose();

    // Hero Asymmetry: Forged-iron side carry handle + leather grip on +X flank
    const handlePts = [
        [L.rCollar - 0.008 * S, 0, L.harnessRearZ + 0.010 * S],
        [L.rCollar + 0.036 * S, 0.006 * S, L.harnessRearZ + 0.035 * S],
        [L.rCollar + 0.044 * S, 0.008 * S, 0],
        [L.rCollar + 0.036 * S, 0.006 * S, L.harnessFwdZ - 0.035 * S],
        [L.rCollar - 0.008 * S, 0, L.harnessFwdZ - 0.010 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 18, 8, { profile: 'round' });
    spinPivot.add(markNamedPart(makeMesh('siege_carry_handle', handleGeo, matIron)));
    handleGeo.dispose();

    const gripWrapGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.095 * S, 0.006 * S, 2, 2.4);
    const gripWrap = markNamedPart(makeMesh('siege_handle_grip', gripWrapGeo, matLeather));
    gripWrap.position.set(L.rCollar + 0.043 * S, 0.008 * S, 0);
    spinPivot.add(gripWrap);
    gripWrapGeo.dispose();

    // Top Ordnance Crest Plate + Canvas Stencil Decal (+Y face)
    const plaqueGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.082 * S, 0.003 * S, 2, 2.3);
    const plaque = markNamedPart(makeMesh('siege_ordnance_plaque', plaqueGeo, matIron));
    plaque.position.set(0, L.rBundle + 0.010 * S, 0);
    spinPivot.add(plaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('siege_caliber_decal', plaque, matStencil, [0.046 * S, 0.070 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    // Optional Forge-Ember Rune Band on core_pivot (localized emissive <= 10%)
    if (hasRuneBand) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.harnessFwdZ + 0.068 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const runeRingGeo = new THREE.TorusGeometry(L.rCollar + 0.018 * S, 0.0065 * S, 8, 20);
        corePivot.add(makeMesh('siege_ember_rune_ring', runeRingGeo, matGlow, false));
        runeRingGeo.dispose();

        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const stud = makeMesh(`siege_ember_stud_${i + 1}`, studGeo, matGlow, false);
            stud.position.set(Math.cos(a) * (L.rCollar + 0.024 * S), Math.sin(a) * (L.rCollar + 0.024 * S), 0);
            corePivot.add(stud);
        }
        studGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.tipMaxZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailMinZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_siege_bolt_bundle', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}