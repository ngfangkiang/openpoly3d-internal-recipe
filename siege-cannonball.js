// Asset: siege_cannonball | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Siege Bombard Shot: Sculpted Warhead Crown -> Banded Iron Sphere & Foundry Stamp -> Brass Fuse Collar -> Braided Fuse & Mortar Fins

export const meta = {
    id: 'siege_cannonball',
    name: 'Siege Cannonball',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'cannonball', 'siege', 'medieval', 'dwarf', 'ordnance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'royal_brass', 'volcanic_slag'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'spiked_breacher', options: ['solid_iron', 'spiked_breacher', 'hellfire_core'] },
        caliber: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        hasEmberRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spiked Siege Shot', values: { colorway: 'forged_iron', warheadStyle: 'spiked_breacher', caliber: 0.36, hasStabilizerFins: true, hasEmberRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Cast Shot', values: { colorway: 'forged_iron', warheadStyle: 'solid_iron', caliber: 0.28, hasStabilizerFins: false, hasEmberRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bombard Shell', values: { colorway: 'royal_brass', warheadStyle: 'spiked_breacher', caliber: 0.44, hasStabilizerFins: true, hasEmberRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Hellfire Mortar Shot', values: { colorway: 'volcanic_slag', warheadStyle: 'hellfire_core', caliber: 0.38, hasStabilizerFins: true, hasEmberRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Finless Incendiary Orb', values: { colorway: 'royal_brass', warheadStyle: 'hellfire_core', caliber: 0.34, hasStabilizerFins: false, hasEmberRing: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['siege_bombard_cannon', 'siege_powder_keg', 'dwarf_siege_engineer', 'fortress_breach_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'royal_brass', 'volcanic_slag'], 'forged_iron');
    const warheadStyle = pick(options.warheadStyle, ['solid_iron', 'spiked_breacher', 'hellfire_core'], 'spiked_breacher');
    const caliber = clamp(options.caliber, 0.28, 0.44, 0.36);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const hasEmberRing = options.hasEmberRing !== undefined ? Boolean(options.hasEmberRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, caliber, hasStabilizerFins, hasEmberRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        forged_iron: { iron: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', wood: '#6E4726', fuse: '#C8A878', ember: '#FF6B00' },
        royal_brass: { iron: '#4B5360', brass: '#E2B44F', steel: '#D4DEE8', wood: '#7E522C', fuse: '#D8BE90', ember: '#FF9E2C' },
        volcanic_slag: { iron: '#2C3038', brass: '#B67B3A', steel: '#8E99A8', wood: '#4D3220', fuse: '#A88E68', ember: '#FF3B2F' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const rBall = caliber * 0.5 * S;
    const ballZ = 0.05 * S;
    const sabotEndZ = ballZ - rBall - 0.095 * S;
    const collarEndZ = sabotEndZ - 0.068 * S;
    const noseBossEndZ = ballZ + rBall + 0.034 * S;

    const L = strictLayout({
        S, rBall, ballZ, sabotEndZ, collarEndZ, noseBossEndZ,
        rSabot: rBall * 0.54,
        rCollar: rBall * 0.44,
        rBoss: rBall * 0.46,
        rRivet: 0.013 * S,
        rFuse: 0.011 * S,
        finLen: 0.14 * S,
        finSpan: rBall * 0.52
    });

    const matIron = makeMat('mat_cb_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_cb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94,
        aoAxis: 'uniform'
    });
    const matWood = makeMat('mat_cb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matFuse = makeMat('mat_cb_fuse', 'secondary_trim', {
        color: pal.fuse, roughness: 0.86, metalness: 0.02,
        microKind: 'woven_basket', aoAxis: 'uniform'
    });
    const matEmber = makeMat('mat_cb_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.12, metalness: 0.10,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_cb_iron) matByName.mat_cb_iron.color.set(p.iron);
        if (matByName.mat_cb_brass) matByName.mat_cb_brass.color.set(p.brass);
        if (matByName.mat_cb_steel) matByName.mat_cb_steel.color.set(p.steel);
        if (matByName.mat_cb_wood) matByName.mat_cb_wood.color.set(p.wood);
        if (matByName.mat_cb_fuse) matByName.mat_cb_fuse.color.set(p.fuse);
        if (matByName.mat_cb_ember) {
            matByName.mat_cb_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_cb_ember, p.ember, 0.45);
            setNightEmissive(matByName.mat_cb_ember, p.ember, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const spherePts = [];
    const sphereSteps = 16;
    for (let i = 0; i <= sphereSteps; i++) {
        const a = -Math.PI * 0.5 + (i / sphereSteps) * Math.PI;
        const rad = i === 0 || i === sphereSteps ? 0 : Math.cos(a) * L.rBall;
        spherePts.push([rad, Math.sin(a) * L.rBall]);
    }
    const sphereGeo = makeLatheProfile(spherePts, 24);
    sphereGeo.rotateX(Math.PI * 0.5);
    const coreSphere = markNamedPart(makeMesh('cb_core_sphere', sphereGeo, matIron));
    coreSphere.position.set(0, 0, L.ballZ);
    spinPivot.add(coreSphere);
    sphereGeo.dispose();

    const bandEqGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBall * 0.94, -0.026 * S], [L.rBall + 0.012 * S, -0.022 * S],
        [L.rBall + 0.012 * S, 0.022 * S], [L.rBall * 0.94, 0.026 * S]
    ], 24));
    bandEqGeo.rotateX(Math.PI * 0.5);
    const eqBand = markNamedPart(makeMesh('cb_equator_band', bandEqGeo, matBrass));
    eqBand.position.set(0, 0, L.ballZ);
    spinPivot.add(eqBand);
    bandEqGeo.dispose();

    const bandVGeo = new THREE.TorusGeometry(L.rBall + 0.002 * S, 0.010 * S, 8, 28);
    const bandV = makeMesh('cb_meridian_band_v', bandVGeo, matBrass);
    bandV.position.set(0, 0, L.ballZ);
    bandV.rotation.y = Math.PI * 0.5;
    spinPivot.add(bandV);
    bandVGeo.dispose();

    const bandHGeo = new THREE.TorusGeometry(L.rBall + 0.006 * S, 0.008 * S, 8, 28);
    const bandH = makeMesh('cb_meridian_band_h', bandHGeo, matBrass);
    bandH.position.set(0, 0, L.ballZ);
    bandH.rotation.x = Math.PI * 0.5;
    spinPivot.add(bandH);
    bandHGeo.dispose();

    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 1));
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rv = makeMesh(`cb_band_rivet_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(Math.cos(a) * (L.rBall + 0.010 * S), Math.sin(a) * (L.rBall + 0.010 * S), L.ballZ);
        spinPivot.add(rv);
    }

    const lugGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.3);
    const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 16);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`cb_lift_lug_${tag}`, lugGeo, matBrass);
        lug.position.set(sgn * (L.rBall + 0.006 * S), 0, L.ballZ - 0.01 * S);
        spinPivot.add(lug);
        const ring = makeMesh(`cb_lift_ring_${tag}`, ringGeo, matSteel);
        ring.position.set(sgn * (L.rBall + 0.036 * S), 0, L.ballZ - 0.01 * S);
        ring.rotation.y = Math.PI * 0.5;
        spinPivot.add(ring);
    }
    lugGeo.dispose();
    ringGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.06, 0], [L.rBoss, 0.018 * S],
        [L.rBoss * 0.82, 0.042 * S], [L.rBoss * 0.62, 0.056 * S], [0, 0.056 * S]
    ], 18));
    bossGeo.rotateX(Math.PI * 0.5);
    const noseBoss = markNamedPart(makeMesh('cb_nose_boss', bossGeo, matBrass));
    noseBoss.position.set(0, 0, L.noseBossEndZ - 0.056 * S);
    spinPivot.add(noseBoss);
    bossGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const nrv = makeMesh(`cb_nose_rivet_${i + 1}`, rivetGeo, matSteel);
        nrv.position.set(Math.cos(a) * L.rBoss * 0.84, Math.sin(a) * L.rBoss * 0.84, L.noseBossEndZ - 0.018 * S);
        spinPivot.add(nrv);
    }
    rivetGeo.dispose();

    let noseTipZ = L.noseBossEndZ + 0.008 * S;
    if (warheadStyle === 'spiked_breacher') {
        const ramLen = 0.115 * S;
        const ramGeo = bakeConvexEdgeHighlight(makeDiamondBlade(ramLen, 0.068 * S, 0.052 * S, 0.052 * S, 0.36), 0.18);
        ramGeo.rotateX(Math.PI * 0.5);
        const ramMesh = markNamedPart(makeMesh('cb_nose_ram_spike', ramGeo, matSteel));
        ramMesh.position.set(0, 0, L.noseBossEndZ - 0.018 * S);
        spinPivot.add(ramMesh);
        ramGeo.dispose();
        noseTipZ = L.noseBossEndZ - 0.018 * S + ramLen;

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0], [0.018 * S, 0], [0.008 * S, 0.064 * S], [0, 0.078 * S], [-0.008 * S, 0.064 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.16);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const sp = makeMesh(`cb_crown_spike_${i + 1}`, spikeGeo, matSteel);
            const rCrown = L.rBall * 0.68;
            sp.position.set(Math.cos(a) * rCrown, Math.sin(a) * rCrown, L.ballZ + L.rBall * 0.56);
            sp.rotation.order = 'ZYX';
            sp.rotation.set(0.62, 0, a - Math.PI * 0.5);
            spinPivot.add(sp);
        }
        spikeGeo.dispose();
    } else if (warheadStyle === 'hellfire_core') {
        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.58, 1));
        const orbMesh = markNamedPart(makeMesh('cb_hellfire_core_orb', orbGeo, matEmber, false));
        orbMesh.position.set(0, 0, L.noseBossEndZ + 0.006 * S);
        spinPivot.add(orbMesh);
        orbGeo.dispose();
        noseTipZ = L.noseBossEndZ + L.rBoss * 0.58 + 0.006 * S;

        const ribGeo = makeRoundedBox(0.014 * S, 0.064 * S, 0.068 * S, 0.004 * S, 2, 2.2);
        const ventEmberGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.004 * S, 1, 2.2);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const rib = makeMesh(`cb_hellfire_cage_${i + 1}`, ribGeo, matIron);
            rib.position.set(Math.cos(a) * L.rBoss * 0.60, Math.sin(a) * L.rBoss * 0.60, L.noseBossEndZ + 0.004 * S);
            rib.rotation.z = a;
            spinPivot.add(rib);

            const av = a + Math.PI * 0.25;
            const vent = makeMesh(`cb_hellfire_vent_${i + 1}`, ventEmberGeo, matEmber, false);
            vent.position.set(Math.cos(av) * L.rBall * 0.78, Math.sin(av) * L.rBall * 0.78, L.ballZ + L.rBall * 0.52);
            vent.rotation.z = av;
            spinPivot.add(vent);
        }
        ribGeo.dispose();
        ventEmberGeo.dispose();
    }

    const medallionGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.012 * S], [0.042 * S, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const medallion = markNamedPart(makeMesh('cb_foundry_medallion', medallionGeo, matBrass));
    medallion.position.set(0, L.rBall - 0.008 * S, L.ballZ + 0.036 * S);
    medallion.rotation.x = 0.22;
    spinPivot.add(medallion);
    medallionGeo.dispose();

    const matStamp = makeCanvasDecal('mat_cb_foundry_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A414A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('32LB', w * 0.5, h * 0.42, w * 0.62);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx2d.fillText('SIEGE', w * 0.5, h * 0.68, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('cb_foundry_decal', medallion, matStamp, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    const sabotStartZ = L.ballZ - L.rBall * 0.60;
    const sabotGeo = makeLatheProfile([
        [0, L.sabotEndZ], [L.rSabot * 0.92, L.sabotEndZ], [L.rSabot * 1.04, L.sabotEndZ + 0.03 * S],
        [L.rBall * 0.72, sabotStartZ], [0, sabotStartZ]
    ], 20);
    sabotGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('cb_sabot_wood', sabotGeo, matWood)));
    sabotGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarEndZ], [L.rCollar * 0.88, L.collarEndZ], [L.rCollar * 1.08, L.collarEndZ + 0.018 * S],
        [L.rCollar * 1.12, L.sabotEndZ + 0.02 * S], [L.rSabot * 0.96, L.sabotEndZ + 0.038 * S], [0, L.sabotEndZ + 0.038 * S]
    ], 18));
    collarGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('cb_sabot_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.048 * S, 0.016 * S, 0.005 * S, 0.008 * S, 0.003 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`cb_collar_vent_${i + 1}`, ventGeo, matIron);
        vent.position.set(Math.cos(a) * L.rCollar * 1.04, Math.sin(a) * L.rCollar * 1.04, L.collarEndZ + 0.036 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    if (hasStabilizerFins) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [L.finLen * 0.82, 0], [L.finLen, L.finSpan * 0.82],
            [L.finLen * 0.58, L.finSpan], [L.finLen * 0.24, L.finSpan * 0.72], [0.01 * S, 0.018 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const fin = markNamedPart(makeMesh(`cb_stab_fin_${i + 1}`, finGeo, matBrass));
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.07, 0, ang);
            fin.position.set(Math.cos(ang) * L.rCollar * 0.84, Math.sin(ang) * L.rCollar * 0.84, L.collarEndZ + 0.004 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();
    }

    const plugGeo = makeRecessedPanel(L.rCollar * 1.35, L.rCollar * 1.35, 0.034 * S, 0.010 * S, 0.016 * S, 0.004 * S);
    const rearPlug = markNamedPart(makeMesh('cb_rear_plug', plugGeo, matIron));
    rearPlug.rotation.y = Math.PI;
    rearPlug.position.set(0, 0, L.collarEndZ + 0.004 * S);
    spinPivot.add(rearPlug);
    plugGeo.dispose();

    const fusePts = [];
    const fuseLen = 0.115 * S;
    for (let k = 0; k <= 14; k++) {
        const t = k / 14;
        const ang = t * Math.PI * 2.2;
        const amp = t * 0.022 * S;
        fusePts.push([Math.cos(ang) * amp, Math.sin(ang) * amp + t * 0.012 * S, L.collarEndZ + 0.014 * S - t * fuseLen]);
    }
    const fuseGeo = makeTaperedTube(fusePts, [L.rFuse * 1.15, L.rFuse * 0.92], 16, 8, { profile: 'round' });
    spinPivot.add(markNamedPart(makeMesh('cb_braided_fuse', fuseGeo, matFuse)));
    fuseGeo.dispose();

    const tipPt = fusePts[fusePts.length - 1];
    const emberTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const emberTip = markNamedPart(makeMesh('cb_fuse_ember_tip', emberTipGeo, matEmber, false));
    emberTip.position.set(tipPt[0], tipPt[1], tipPt[2]);
    spinPivot.add(emberTip);
    emberTipGeo.dispose();

    if (hasEmberRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.sabotEndZ + 0.01 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const emberRingGeo = new THREE.TorusGeometry(L.rBall * 0.82, 0.009 * S, 8, 22);
        const emberRing = makeMesh('cb_ember_ring', emberRingGeo, matEmber, false);
        emberRing.userData.allowFloat = true;
        corePivot.add(emberRing);
        emberRingGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const spk = makeMesh(`cb_ember_spark_${i + 1}`, sparkGeo, matEmber, false);
            spk.position.set(Math.cos(a) * L.rBall * 0.94, Math.sin(a) * L.rBall * 0.94, 0);
            spk.userData.allowFloat = true;
            corePivot.add(spk);
        }
        sparkGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tipPt[2] - 0.018 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_siege_cannonball', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}