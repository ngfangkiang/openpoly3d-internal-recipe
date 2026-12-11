// Asset: siege_stone_boulder | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | Rig: projectile_flight | Pivot: center (locked)
// Iron-banded medieval siege boulder with faceted granite core, forged ram crown, sling cup & ember fissures.

export const meta = {
    id: 'siege_stone_boulder',
    name: 'Siege Stone Boulder',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'siege', 'boulder', 'stone', 'catapult', 'trebuchet', 'medieval', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        stoneType: { type: 'select', group: 'style', default: 'granite', options: ['granite', 'basalt', 'sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderRadius: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        bandStyle: { type: 'select', group: 'structure', default: 'caged', options: ['banded', 'caged', 'spiked'] },
        hasEmberCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Caged Siege Boulder',
            values: { stoneType: 'granite', accentColor: '', boulderRadius: 0.30, bandStyle: 'caged', hasEmberCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Field Stone',
            values: { stoneType: 'sandstone', accentColor: '', boulderRadius: 0.24, bandStyle: 'banded', hasEmberCore: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Spiked Fortress Breaker',
            values: { stoneType: 'basalt', accentColor: '', boulderRadius: 0.36, bandStyle: 'spiked', hasEmberCore: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Incendiary Magma Shot',
            values: { stoneType: 'basalt', accentColor: '#FF6B00', boulderRadius: 0.32, bandStyle: 'caged', hasEmberCore: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Iron-Spiked Ram Shot',
            values: { stoneType: 'granite', accentColor: '#FF9E2C', boulderRadius: 0.28, bandStyle: 'spiked', hasEmberCore: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_trebuchet_siege', 'iron_barbed_ballista_bolt', 'flaming_pitch_barrel', 'castle_stone_battlement'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const stoneType = pick(options.stoneType, ['granite', 'basalt', 'sandstone'], 'granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderRadius = clamp(options.boulderRadius, 0.24, 0.36, 0.30);
    const bandStyle = pick(options.bandStyle, ['banded', 'caged', 'spiked'], 'caged');
    const hasEmberCore = options.hasEmberCore !== undefined ? Boolean(options.hasEmberCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ stoneType, accentColor, boulderRadius, bandStyle, hasEmberCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: bandStyle === 'spiked' ? 'epic' : 'rare'
    });

    const PALETTES = {
        granite: { stone: '#7A828E', chip: '#646C78', iron: '#3A414A', brass: '#D4A24C', wood: '#6E4726', ember: '#FF6B00' },
        basalt: { stone: '#464C56', chip: '#373C45', iron: '#525964', brass: '#C9963E', wood: '#5A3A22', ember: '#FF4500' },
        sandstone: { stone: '#B6966C', chip: '#9B7D56', iron: '#444A52', brass: '#D4A24C', wood: '#7A4F2B', ember: '#FF9E2C' }
    };
    const pal = PALETTES[stoneType] || PALETTES.granite;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rBoulder = boulderRadius * S;
    const L = strictLayout({
        S,
        rBoulder,
        rBand: rBoulder * 1.015,
        bandW: 0.026 * S,
        ramLen: rBoulder * 0.42,
        tailLen: rBoulder * 0.34,
        rClamp: 0.056 * S,
        rRivet: 0.011 * S,
        rSpike: 0.028 * S,
        spikeLen: rBoulder * 0.36,
        noseZ: rBoulder * 1.06 + rBoulder * 0.42,
        tailZ: -(rBoulder * 1.05 + rBoulder * 0.28)
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoAxis: 'uniform', weathering: 'subtle'
    });
    const matChip = makeMat('mat_boulder_chip', 'secondary_trim', {
        color: pal.chip, roughness: 0.84, metalness: 0.04, microKind: 'stone', aoAxis: 'uniform'
    });
    const matIron = makeMat('mat_boulder_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_boulder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'uniform'
    });
    const matWood = makeMat('mat_boulder_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoAxis: 'uniform'
    });
    const matEmber = makeMat('mat_boulder_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneType] || PALETTES.granite;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_chip) matByName.mat_boulder_chip.color.set(p.chip);
        if (matByName.mat_boulder_iron) matByName.mat_boulder_iron.color.set(p.iron);
        if (matByName.mat_boulder_brass) matByName.mat_boulder_brass.color.set(p.brass);
        if (matByName.mat_boulder_wood) matByName.mat_boulder_wood.color.set(p.wood);
        if (matByName.mat_boulder_ember) {
            matByName.mat_boulder_ember.color.set(g);
            setDayEmissive(matByName.mat_boulder_ember, g, 0.45);
            setNightEmissive(matByName.mat_boulder_ember, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // 1. Primary Faceted Siege Stone Core
    const coreGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rBoulder, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.4,
            scaleX: 1.0, scaleY: 0.96, scaleZ: 1.08, seed: 41
        })),
        0.14
    );
    const boulderCore = markNamedPart(makeMesh('boulder_stone_core', coreGeo, matStone));
    spinPivot.add(boulderCore);
    coreGeo.dispose();

    // 2. Embedded Chiseled Stone Outcrops (Big-Medium-Small relief on all views)
    const slabDirs = [
        [0.68, 0.56, 0.44], [-0.66, 0.54, 0.46], [0.72, -0.50, -0.44],
        [-0.70, -0.52, -0.46], [0.58, 0.60, -0.52], [-0.56, -0.58, 0.54]
    ];
    for (let i = 0; i < slabDirs.length; i++) {
        const [dx, dy, dz] = slabDirs[i];
        const slabGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(L.rBoulder * 0.34, {
                wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2,
                scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 101 + i * 17
            })),
            0.12
        );
        const slab = makeMesh(`boulder_chisel_slab_${i + 1}`, slabGeo, matChip);
        const dist = L.rBoulder * 0.76;
        slab.position.set(dx * dist, dy * dist * 0.96, dz * dist * 1.05);
        slab.rotation.set((rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45);
        spinPivot.add(slab);
        slabGeo.dispose();
    }

    // 3. Hardwood Shim Wedges under Iron Straps
    const wedgeGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.044 * S, 0.005 * S, 2, 2.3, 0.78);
    const wedgeAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < wedgeAngles.length; i++) {
        const a = wedgeAngles[i];
        const wedge = makeMesh(`boulder_shim_wedge_${i + 1}`, wedgeGeo, matWood);
        wedge.position.set(Math.cos(a) * L.rBoulder * 0.94, Math.sin(a) * L.rBoulder * 0.94, (i % 2 === 0 ? 1 : -1) * 0.04 * S);
        wedge.rotation.set(0.04 * (i % 2 === 0 ? 1 : -1), 0, a - Math.PI * 0.5);
        spinPivot.add(wedge);
    }
    wedgeGeo.dispose();

    // 4. Forged Iron Retention Bands (Closed Strap Loops)
    const buildStrapRing = (name, rx, ry, rz, plane, tiltRad = 0) => {
        const pts = [];
        const segs = 24;
        for (let k = 0; k < segs; k++) {
            const t = (k / segs) * Math.PI * 2;
            const c = Math.cos(t);
            const s = Math.sin(t);
            if (plane === 'xy') {
                pts.push([c * rx, s * ry, 0]);
            } else if (plane === 'yz') {
                pts.push([0, c * ry, s * rz]);
            } else {
                pts.push([c * rx, 0, s * rz]);
            }
        }
        const geo = makeTaperedTube(pts, L.bandW * 0.55, segs, 6, {
            profile: 'strap', aspect: 2.3, closed: true
        });
        const mesh = markNamedPart(makeMesh(name, geo, matIron));
        if (tiltRad !== 0) mesh.rotation.z = tiltRad;
        spinPivot.add(mesh);
        geo.dispose();
        return mesh;
    };

    buildStrapRing('boulder_iron_band_eq', L.rBand, L.rBand * 0.96, L.rBand * 1.07, 'xy');
    buildStrapRing('boulder_iron_band_v1', L.rBand, L.rBand * 0.97, L.rBand * 1.08, 'yz');
    buildStrapRing('boulder_iron_band_v2', L.rBand * 1.01, L.rBand * 0.97, L.rBand * 1.08, 'xz');

    if (bandStyle === 'caged' || bandStyle === 'spiked') {
        buildStrapRing('boulder_cage_diag_1', L.rBand * 1.015, L.rBand * 0.975, L.rBand * 1.085, 'yz', Math.PI * 0.25);
        buildStrapRing('boulder_cage_diag_2', L.rBand * 1.015, L.rBand * 0.975, L.rBand * 1.085, 'yz', -Math.PI * 0.25);
    }

    // 5. Band Junction Clamp Plates & Chunky Brass Rivets
    const clampGeo = makeRoundedBox(L.rClamp * 1.65, 0.026 * S, L.rClamp * 1.65, 0.008 * S, 2, 2.35, 0.88);
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet * 1.15, 0], [L.rRivet, L.rRivet * 0.65], [L.rRivet * 0.55, L.rRivet * 1.05], [0, L.rRivet * 1.15]
    ], 8);
    const clampMounts = [
        { name: 'top', pos: [0, L.rBoulder * 0.96, 0], rot: [0, 0, 0] },
        { name: 'bot', pos: [0, -L.rBoulder * 0.96, 0], rot: [Math.PI, 0, 0] },
        { name: 'l', pos: [L.rBoulder * 0.99, 0, 0], rot: [0, 0, -Math.PI * 0.5] },
        { name: 'r', pos: [-L.rBoulder * 0.99, 0, 0], rot: [0, 0, Math.PI * 0.5] }
    ];
    let topClampMesh = null;
    for (let i = 0; i < clampMounts.length; i++) {
        const cm = clampMounts[i];
        const plate = markNamedPart(makeMesh(`boulder_clamp_${cm.name}`, clampGeo, matIron));
        plate.position.set(cm.pos[0], cm.pos[1], cm.pos[2]);
        plate.rotation.set(cm.rot[0], cm.rot[1], cm.rot[2]);
        spinPivot.add(plate);
        if (cm.name === 'top') topClampMesh = plate;

        for (const [ri, rx] of [[-1, -L.rClamp * 0.45], [1, L.rClamp * 0.45]]) {
            const riv = makeMesh(`boulder_clamp_rivet_${i * 2 + (ri < 0 ? 1 : 2)}`, rivetGeo, matBrass);
            const rz = (ri < 0 ? -1 : 1) * L.rClamp * 0.45;
            if (cm.name === 'top') {
                riv.position.set(rx, L.rBoulder * 0.96 + 0.011 * S, rz);
            } else if (cm.name === 'bot') {
                riv.position.set(rx, -L.rBoulder * 0.96 - 0.011 * S, rz);
                riv.rotation.x = Math.PI;
            } else if (cm.name === 'l') {
                riv.position.set(L.rBoulder * 0.99 + 0.011 * S, rx, rz);
                riv.rotation.z = -Math.PI * 0.5;
            } else {
                riv.position.set(-L.rBoulder * 0.99 - 0.011 * S, rx, rz);
                riv.rotation.z = Math.PI * 0.5;
            }
            spinPivot.add(riv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // Foundry Medallion Decal on Top Clamp Plate
    const matMedallion = makeCanvasDecal('mat_boulder_foundry_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.07;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IX', cx, cy + w * 0.02, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    if (topClampMesh) {
        mountSurfaceDecal('boulder_foundry_decal', topClampMesh, matMedallion, [L.rClamp * 1.15, L.rClamp * 1.15], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
        });
    }

    // 6. Front +Z Forged Impact Ram Crown (Directional Warhead Silhouette)
    const ramBaseZ = L.rBoulder * 0.96;
    const ramCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoulder * 0.52, 0], [L.rBoulder * 0.48, 0.036 * S],
        [L.rBoulder * 0.34, 0.068 * S], [0, 0.068 * S]
    ], 8));
    ramCollarGeo.rotateX(Math.PI * 0.5);
    const ramCollar = markNamedPart(makeMesh('boulder_ram_collar', ramCollarGeo, matIron));
    ramCollar.position.set(0, 0, ramBaseZ);
    spinPivot.add(ramCollar);
    ramCollarGeo.dispose();

    const ramNoseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBoulder * 0.31, 0], [L.rBoulder * 0.25, L.ramLen * 0.42],
        [L.rBoulder * 0.11, L.ramLen * 0.82], [0, L.ramLen]
    ], 6)), 0.18);
    ramNoseGeo.rotateX(Math.PI * 0.5);
    const ramNose = markNamedPart(makeMesh('boulder_ram_nose', ramNoseGeo, matBrass));
    ramNose.position.set(0, 0, ramBaseZ + 0.048 * S);
    spinPivot.add(ramNose);
    ramNoseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.068 * S, -0.016 * S], [0.052 * S, 0.022 * S], [0, 0.034 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`boulder_ram_lug_${i + 1}`, lugGeo, matIron);
        lug.rotation.order = 'ZYX';
        lug.rotation.set(0, 0, a);
        lug.position.set(Math.cos(a) * L.rBoulder * 0.36, Math.sin(a) * L.rBoulder * 0.36, ramBaseZ + 0.022 * S);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    // Optional Forged Impact Spikes (structure knob)
    if (bandStyle === 'spiked') {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rSpike * 1.15, 0], [L.rSpike * 0.82, L.spikeLen * 0.28], [0, L.spikeLen]
        ], 4)), 0.18);
        const spikeDirs = [
            [0.86, 0, 0.50], [-0.86, 0, 0.50], [0, 0.86, 0.50],
            [0, -0.86, 0.50], [0.62, 0.62, 0.46], [-0.62, -0.62, 0.46]
        ];
        const upVec = new THREE.Vector3(0, 1, 0);
        for (let i = 0; i < spikeDirs.length; i++) {
            const dir = new THREE.Vector3(spikeDirs[i][0], spikeDirs[i][1], spikeDirs[i][2]).normalize();
            const sp = makeMesh(`boulder_iron_spike_${i + 1}`, spikeGeo, matIron);
            sp.position.copy(dir).multiplyScalar(L.rBoulder * 0.94);
            sp.quaternion.setFromUnitVectors(upVec, dir);
            spinPivot.add(sp);
        }
        spikeGeo.dispose();
    }

    // 7. Rear -Z Recessed Trebuchet Sling Cup, Brass Shackles & Stabilizer Cleats
    const tailBaseZ = -L.rBoulder * 1.02;
    const cupGeo = makeRecessedPanel(L.rBoulder * 0.72, L.rBoulder * 0.72, 0.072 * S, 0.026 * S, 0.036 * S, 0.008 * S);
    const tailCup = markNamedPart(makeMesh('boulder_sling_cup', cupGeo, matIron));
    tailCup.rotation.y = Math.PI;
    tailCup.position.set(0, 0, tailBaseZ);
    spinPivot.add(tailCup);
    cupGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`boulder_sling_shackle_${sgn > 0 ? 'l' : 'r'}`, shackleGeo, matBrass);
        sh.position.set(sgn * L.rBoulder * 0.34, 0, tailBaseZ - 0.018 * S);
        sh.rotation.y = Math.PI * 0.5;
        spinPivot.add(sh);
    }
    shackleGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.tailLen * 0.75, 0], [L.tailLen * 0.88, 0.046 * S],
        [L.tailLen * 0.34, 0.056 * S], [0, 0.026 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const cleat = makeMesh(`boulder_tail_cleat_${i + 1}`, cleatGeo, matIron);
        cleat.rotation.order = 'ZYX';
        cleat.rotation.set(0.07, Math.PI, ang);
        cleat.position.set(Math.cos(ang) * L.rBoulder * 0.32, Math.sin(ang) * L.rBoulder * 0.32, tailBaseZ + 0.04 * S);
        spinPivot.add(cleat);
    }
    cleatGeo.dispose();

    // 8. Optional Incendiary Magma / Ember Core (core_pivot)
    if (hasEmberCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const fissureGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
        const fissureDirs = [
            [0.62, 0.62, 0.42], [-0.62, 0.62, -0.42],
            [0.62, -0.62, -0.42], [-0.62, -0.62, 0.42]
        ];
        for (let i = 0; i < fissureDirs.length; i++) {
            const [fx, fy, fz] = fissureDirs[i];
            const shard = makeMesh(`boulder_ember_fissure_${i + 1}`, fissureGeo, matEmber, false);
            shard.position.set(fx * L.rBoulder * 1.02, fy * L.rBoulder * 0.98, fz * L.rBoulder * 1.05);
            shard.scale.set(1.2, 0.65, 1.45);
            shard.rotation.set(0.4 * (i + 1), 0.7 * i, 0.3);
            corePivot.add(shard);
        }
        fissureGeo.dispose();

        const brazierCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.056 * S, 0));
        const brazierCore = markNamedPart(makeMesh('boulder_ember_brazier', brazierCoreGeo, matEmber, false));
        brazierCore.position.set(0, 0, tailBaseZ - 0.012 * S);
        corePivot.add(brazierCore);
        brazierCoreGeo.dispose();
    }

    // 9. Standard Projectile Sockets & Analytical Collider
    addSocket('nose_hit', animGroup, [0, 0, L.noseZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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