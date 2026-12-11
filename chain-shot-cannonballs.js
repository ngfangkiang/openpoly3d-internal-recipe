// Asset: chain_shot_cannonballs | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Dual forged-iron naval cannonballs linked by an interlocking stud-link chain along +Z.
export const meta = {
    id: 'chain_shot_cannonballs',
    name: 'Chain Shot Cannonballs',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'cannonball', 'chain_shot', 'naval', 'pirate', 'siege', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_navy', options: ['royal_navy', 'blackbeard_iron', 'heated_broadside'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shotStyle: { type: 'select', group: 'structure', default: 'classic_iron', options: ['classic_iron', 'rigging_barbed', 'heavy_breech'] },
        chainSpan: { type: 'number', group: 'proportion', default: 0.84, min: 0.64, max: 1.04, step: 0.08 },
        linkCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Broadside Shot', values: { colorway: 'royal_navy', accentColor: '', shotStyle: 'classic_iron', chainSpan: 0.84, linkCount: 5, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Deck Chain Shot', values: { colorway: 'blackbeard_iron', accentColor: '', shotStyle: 'classic_iron', chainSpan: 0.64, linkCount: 3, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Chain Shot', values: { colorway: 'royal_navy', accentColor: '', shotStyle: 'heavy_breech', chainSpan: 1.04, linkCount: 7, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Heated Furnace Shot', values: { colorway: 'heated_broadside', accentColor: '#FF6B1A', shotStyle: 'rigging_barbed', chainSpan: 0.92, linkCount: 5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barbed Mast-Ripper', values: { colorway: 'blackbeard_iron', accentColor: '#00E5FF', shotStyle: 'rigging_barbed', chainSpan: 0.76, linkCount: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_deck_cannon', 'black_powder_keg', 'pirate_cutlass_blade', 'grapeshot_canister_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_navy', 'blackbeard_iron', 'heated_broadside'], 'royal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shotStyle = pick(options.shotStyle, ['classic_iron', 'rigging_barbed', 'heavy_breech'], 'classic_iron');
    const chainSpan = clamp(options.chainSpan, 0.64, 1.04, 0.84);
    const linkCountRaw = clampInt(options.linkCount, 3, 7, 5);
    const linkCount = linkCountRaw % 2 === 0 ? linkCountRaw + 1 : linkCountRaw;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shotStyle, chainSpan, linkCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: shotStyle === 'heavy_breech' ? 'legendary' : shotStyle === 'rigging_barbed' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_navy: { iron: '#3E4652', chain: '#545E6C', brass: '#D4A24C', rope: '#765232', glow: '#FF9E2C' },
        blackbeard_iron: { iron: '#2F343D', chain: '#454C58', brass: '#B88940', rope: '#5C3D24', glow: '#00E5FF' },
        heated_broadside: { iron: '#3A3538', chain: '#564746', brass: '#DC9A3C', rope: '#523426', glow: '#FF6B1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBallVal = (shotStyle === 'heavy_breech' ? 0.104 : 0.098) * S;
    const spanVal = chainSpan * S;
    const zBallVal = spanVal * 0.5 - rBallVal;
    const zInnerVal = zBallVal - rBallVal;
    const zShackleApexVal = Math.max(0.06 * S, zInnerVal - 0.036 * S);

    const L = strictLayout({
        S,
        span: spanVal,
        halfSpan: spanVal * 0.5,
        rBall: rBallVal,
        zBall: zBallVal,
        zInner: zInnerVal,
        zShackleApex: zShackleApexVal,
        rCollar: 0.044 * S,
        rWire: 0.0115 * S,
        linkW: 0.025 * S,
        rRivet: 0.0085 * S,
        finLen: 0.088 * S,
        linkCount
    });

    const matIron = makeMat('mat_shot_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'metal', aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matChain = makeMat('mat_shot_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_shot_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRope = makeMat('mat_shot_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02,
        microKind: 'woven_basket', aoAxis: 'uniform'
    });
    const matEmber = makeMat('mat_shot_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shot_iron) matByName.mat_shot_iron.color.set(p.iron);
        if (matByName.mat_shot_chain) matByName.mat_shot_chain.color.set(p.chain);
        if (matByName.mat_shot_brass) matByName.mat_shot_brass.color.set(p.brass);
        if (matByName.mat_shot_rope) matByName.mat_shot_rope.color.set(p.rope);
        if (matByName.mat_shot_ember) {
            matByName.mat_shot_ember.color.set(g);
            setDayEmissive(matByName.mat_shot_ember, g, 0.35);
            setNightEmissive(matByName.mat_shot_ember, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const ballProfile = [];
    const latSteps = 14;
    for (let i = 0; i <= latSteps; i++) {
        const t = i / latSteps;
        const theta = (t - 0.5) * Math.PI;
        const rBase = Math.cos(theta) * L.rBall;
        const yBase = Math.sin(theta) * L.rBall;
        const seamBulge = Math.abs(theta) < 0.14 ? 0.0045 * S : 0;
        ballProfile.push([i === 0 || i === latSteps ? 0 : Math.max(0.001 * S, rBase + seamBulge), yBase]);
    }
    const ballGeo = makeLatheProfile(ballProfile, 18);
    ballGeo.rotateX(Math.PI * 0.5);

    const frontBall = markNamedPart(makeMesh('shot_front_cannonball', ballGeo, matIron));
    frontBall.position.set(0, 0, L.zBall);
    spinPivot.add(frontBall);

    const rearBall = markNamedPart(makeMesh('shot_rear_cannonball', ballGeo, matIron));
    rearBall.position.set(0, 0, -L.zBall);
    spinPivot.add(rearBall);
    ballGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBall * 0.94, -0.014 * S],
        [L.rBall + 0.0085 * S, -0.011 * S],
        [L.rBall + 0.0105 * S, 0],
        [L.rBall + 0.0085 * S, 0.011 * S],
        [L.rBall * 0.94, 0.014 * S]
    ], 16));
    bandGeo.rotateX(Math.PI * 0.5);

    for (const [tag, zPos] of [['front', L.zBall], ['rear', -L.zBall]]) {
        const eqBand = markNamedPart(makeMesh(`shot_${tag}_equator_band`, bandGeo, matBrass));
        eqBand.position.set(0, 0, zPos);
        spinPivot.add(eqBand);
    }
    bandGeo.dispose();

    const strapPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = L.rBall + 0.003 * S;
        strapPts.push([Math.cos(a) * r, Math.sin(a) * r, 0]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 18, 6, { profile: 'strap', closed: true });
    for (const [tag, zPos] of [['front', L.zBall], ['rear', -L.zBall]]) {
        const strapV = makeMesh(`shot_${tag}_iron_strap_v`, strapGeo, matChain);
        strapV.rotation.y = Math.PI * 0.5;
        strapV.position.set(0, 0, zPos);
        spinPivot.add(strapV);

        const strapH = makeMesh(`shot_${tag}_iron_strap_h`, strapGeo, matChain);
        strapH.rotation.x = Math.PI * 0.5;
        strapH.position.set(0, 0, zPos);
        spinPivot.add(strapH);
    }
    strapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rCollar * 1.24, -0.020 * S],
        [L.rCollar * 1.18, 0.004 * S],
        [L.rCollar * 0.88, 0.018 * S],
        [0, 0.020 * S]
    ], 14));
    collarGeo.rotateX(Math.PI * 0.5);

    const shacklePts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const a = Math.PI * t;
        const x = Math.cos(a) * (0.024 * S);
        const z = -0.016 * S + Math.sin(a) * (0.052 * S);
        shacklePts.push([x, 0, z]);
    }
    const shackleGeo = makeTaperedTube(shacklePts, L.rWire * 0.92, 14, 8, { profile: 'round', capEnds: true });

    const pinGeo = makeLatheProfile([
        [0, -0.034 * S], [0.0085 * S, -0.034 * S], [0.0085 * S, -0.026 * S],
        [0.006 * S, -0.024 * S], [0.006 * S, 0.024 * S],
        [0.0085 * S, 0.026 * S], [0.0085 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    const rivetGeo = makeRoundedBox(L.rRivet * 1.4, L.rRivet * 1.4, L.rRivet * 1.4, L.rRivet * 0.45, 1, 2.4);
    const ropeGeo = makeLatheProfile([
        [L.rCollar * 1.12, -0.008 * S], [L.rCollar * 1.34, -0.004 * S],
        [L.rCollar * 1.36, 0.004 * S], [L.rCollar * 1.12, 0.008 * S]
    ], 14);
    ropeGeo.rotateX(Math.PI * 0.5);

    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const collar = markNamedPart(makeMesh(`shot_${tag}_shackle_collar`, collarGeo, matBrass));
        collar.position.set(0, 0, sgn * L.zInner);
        if (sgn > 0) collar.rotation.y = Math.PI;
        spinPivot.add(collar);

        const ropeRing = makeMesh(`shot_${tag}_wad_ring`, ropeGeo, matRope);
        ropeRing.position.set(0, 0, sgn * (L.zInner + 0.012 * S));
        spinPivot.add(ropeRing);

        const shackle = markNamedPart(makeMesh(`shot_${tag}_u_shackle`, shackleGeo, matChain));
        shackle.position.set(0, 0, sgn * L.zInner);
        if (sgn > 0) shackle.rotation.y = Math.PI;
        spinPivot.add(shackle);

        const pin = makeMesh(`shot_${tag}_clevis_pin`, pinGeo, matBrass);
        pin.position.set(0, 0, sgn * (L.zInner - 0.008 * S));
        spinPivot.add(pin);

        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rv = makeMesh(`shot_${tag}_rivet_${ri + 1}`, rivetGeo, matBrass);
            const rPos = L.rBall + 0.004 * S;
            rv.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, sgn * L.zBall);
            spinPivot.add(rv);
        }
    }
    collarGeo.dispose();
    shackleGeo.dispose();
    pinGeo.dispose();
    rivetGeo.dispose();
    ropeGeo.dispose();

    const linkStep = (2 * L.zShackleApex) / (L.linkCount + 0.35);
    const linkHalfLen = Math.max(0.032 * S, linkStep * 0.72);
    const linkPts = [];
    const linkSamples = 20;
    const straightHalf = Math.max(0.006 * S, linkHalfLen - L.linkW);
    for (let i = 0; i < linkSamples; i++) {
        const t = i / linkSamples;
        const seg = t * 4;
        let x = 0;
        let z = 0;
        if (seg < 1) {
            const a = -Math.PI * 0.5 + seg * Math.PI;
            x = Math.cos(a) * L.linkW;
            z = straightHalf + Math.sin(a) * L.linkW;
        } else if (seg < 2) {
            const u = seg - 1;
            x = -L.linkW;
            z = straightHalf - u * (2 * straightHalf);
        } else if (seg < 3) {
            const a = Math.PI * 0.5 + (seg - 2) * Math.PI;
            x = Math.cos(a) * L.linkW;
            z = -straightHalf + Math.sin(a) * L.linkW;
        } else {
            const u = seg - 3;
            x = L.linkW;
            z = -straightHalf + u * (2 * straightHalf);
        }
        linkPts.push([x, 0, z]);
    }
    const chainLinkGeo = makeTaperedTube(linkPts, L.rWire, 20, 8, { profile: 'round', closed: true });
    const studGeo = makeRoundedBox(L.linkW * 1.9, L.rWire * 1.25, L.rWire * 1.35, L.rWire * 0.35, 1, 2.4);

    const midIdx = (L.linkCount - 1) * 0.5;
    for (let i = 0; i < L.linkCount; i++) {
        const zCenter = (i - midIdx) * linkStep;
        const rollAngle = (i % 2 === 0) ? 0 : Math.PI * 0.5;

        const linkMesh = markNamedPart(makeMesh(`shot_chain_link_${i + 1}`, chainLinkGeo, matChain));
        linkMesh.position.set(0, 0, zCenter);
        linkMesh.rotation.z = rollAngle;
        spinPivot.add(linkMesh);

        const studMesh = makeMesh(`shot_chain_stud_${i + 1}`, studGeo, matIron);
        studMesh.position.set(0, 0, zCenter);
        studMesh.rotation.z = rollAngle;
        spinPivot.add(studMesh);
    }
    chainLinkGeo.dispose();
    studGeo.dispose();

    const noseRecessGeo = makeRecessedPanel(0.056 * S, 0.056 * S, 0.026 * S, 0.011 * S, 0.014 * S, 0.003 * S);
    const noseCap = markNamedPart(makeMesh('shot_front_fuse_port', noseRecessGeo, matBrass));
    noseCap.position.set(0, 0, L.zBall + L.rBall - 0.008 * S);
    spinPivot.add(noseCap);

    const noseCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const noseCore = makeMesh('shot_front_fuse_core', noseCoreGeo, matEmber, false);
    noseCore.position.set(0, 0, L.zBall + L.rBall - 0.004 * S);
    spinPivot.add(noseCore);

    const breechCap = markNamedPart(makeMesh('shot_rear_breech_port', noseRecessGeo, matBrass));
    breechCap.rotation.y = Math.PI;
    breechCap.position.set(0, 0, -L.zBall - L.rBall + 0.008 * S);
    spinPivot.add(breechCap);

    const breechCore = makeMesh('shot_rear_breech_ember', noseCoreGeo, matEmber, false);
    breechCore.position.set(0, 0, -L.zBall - L.rBall + 0.004 * S);
    spinPivot.add(breechCore);
    noseRecessGeo.dispose();
    noseCoreGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.finLen * 0.86, 0], [L.finLen, 0.036 * S],
        [L.finLen * 0.52, 0.048 * S], [L.finLen * 0.16, 0.032 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = markNamedPart(makeMesh(`shot_rear_stabilizer_fin_${i + 1}`, finGeo, matChain));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(Math.cos(ang) * L.rBall * 0.72, Math.sin(ang) * L.rBall * 0.72, -L.zBall - 0.044 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    if (shotStyle === 'rigging_barbed') {
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.014 * S], [0.068 * S, -0.026 * S], [0.088 * S, 0.008 * S], [0.022 * S, 0.044 * S], [0, 0.036 * S]
        ], 0.012 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const barb = markNamedPart(makeMesh(`shot_front_rigging_blade_${i + 1}`, barbGeo, matChain));
            barb.rotation.order = 'ZYX';
            barb.rotation.set(-0.06, 0, ang);
            barb.position.set(Math.cos(ang) * L.rBall * 0.78, Math.sin(ang) * L.rBall * 0.78, L.zBall - 0.018 * S);
            spinPivot.add(barb);
        }
        barbGeo.dispose();
    } else if (shotStyle === 'heavy_breech') {
        const armorCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBall * 0.68, -0.024 * S], [L.rBall * 1.14, -0.016 * S],
            [L.rBall * 1.18, 0.012 * S], [L.rBall * 0.78, 0.024 * S]
        ], 14));
        armorCollarGeo.rotateX(Math.PI * 0.5);
        for (const [tag, zPos] of [['front', L.zBall + 0.042 * S], ['rear', -L.zBall - 0.042 * S]]) {
            const ring = markNamedPart(makeMesh(`shot_${tag}_breech_shroud`, armorCollarGeo, matBrass));
            ring.position.set(0, 0, zPos);
            spinPivot.add(ring);
        }
        armorCollarGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -34, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberRingGeo = new THREE.TorusGeometry(0.056 * S, 0.0065 * S, 8, 20);
    corePivot.add(makeMesh('shot_ember_core_ring', emberRingGeo, matEmber, false));
    emberRingGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_shot_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24LB', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal('shot_front_caliber_mark', frontBall, matMedallion, [L.rBall * 0.78, L.rBall * 0.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('shot_rear_caliber_mark', rearBall, matMedallion, [L.rBall * 0.78, L.rBall * 0.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    addSocket('nose_hit', animGroup, [0, 0, L.zBall + L.rBall + 0.018 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.zBall - L.rBall - 0.018 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_chain_shot_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}